<script>
  import { regions, allStories as stories, regionOfStop } from './data/regions.js'
  import { gloss, isimler } from './data/sozluk.js'
  import { game, save, finishStory } from './game.svelte.js'
  import { speak, stopSpeaking } from './speak.js'
  import WordSheet from './WordSheet.svelte'
  import Fox from './Fox.svelte'

  let { t, initial = null, onSprint } = $props()

  let openId = $state(null)
  let sheetWord = $state(null)
  let picked = $state(null)
  let reward = $state(null)
  let options = $state([])

  // ---- metni cümlelere ve dokunulabilir kelimelere ayır ----
  const RX_TARGET = /\[([^\]|]+)(?:\|([^\]]+))?\]/g
  const RX_SENT = /[^.!?]+[.!?]+["”]?\s*|[^.!?]+$/g
  const RX_WORD = /\p{L}+(?:'\p{L}+)?(?:-\p{L}+)*/gu
  const plain = s => s.replace(RX_TARGET, '$1')

  function words(text, sentence, out, regionId) {
    let last = 0
    for (const m of text.matchAll(RX_WORD)) {
      if (m.index > last) out.push({ text: text.slice(last, m.index) })
      const low = m[0].toLowerCase()
      const isName = isimler.has(low) && (low !== 'can' || /^C/.test(m[0]))
      const d = isName ? null : gloss(low, regionId)
      if (d) {
        const [tr, lemma] = Array.isArray(d) ? d : [d, null]
        out.push({ text: m[0], dict: { w: m[0].toLowerCase(), tr, lemma, ex: sentence.trim(),
          deckWord: { w: lemma ?? low, tr, pos: lemma ? `hikâyede: ${low}` : 'kendi kelimen', ex: sentence.trim() } } })
      } else out.push({ text: m[0] })
      last = m.index + m[0].length
    }
    if (last < text.length) out.push({ text: text.slice(last) })
  }

  function build(story, stopWords, regionId) {
    const sents = []   // { text (düz), segs, para }
    story.text.forEach((par, pi) => {
      for (const raw of par.match(RX_SENT) ?? []) {
        const sentence = plain(raw)
        const segs = []
        let last = 0
        for (const m of raw.matchAll(RX_TARGET)) {
          if (m.index > last) words(raw.slice(last, m.index), sentence, segs, regionId)
          const key = (m[2] || m[1]).toLowerCase()
          segs.push({ text: m[1], target: stopWords.find(w => w.w === key) })
          last = m.index + m[0].length
        }
        if (last < raw.length) words(raw.slice(last), sentence, segs, regionId)
        sents.push({ text: sentence, segs, para: pi })
      }
    })
    return sents
  }

  let reg = $derived(openId ? regionOfStop(openId) : null)
  let stop = $derived(reg ? reg.stops.find(s => s.id === openId) : null)
  let story = $derived(openId ? stories[openId] : null)
  let sents = $derived(story ? build(story, stop.words, reg.id) : [])
  let paras = $derived(story ? story.text.map((_, pi) => sents.map((s, i) => ({ ...s, i })).filter(s => s.para === pi)) : [])

  // ---- oynatıcı: cümle cümle okur, kaldığı yerden devam eder ----
  const RATES = [0.5, 0.75, 1, 1.25, 1.5]
  let idx = $state(0)
  let playing = $state(false)
  let started = $state(false)
  let token = 0

  function playFrom(i) {
    const my = ++token
    idx = i
    playing = true
    started = true
    speak(sents[i].text, game.ttsRate, () => {
      if (my !== token || !playing) return
      if (idx + 1 < sents.length) playFrom(idx + 1)
      else { playing = false; idx = 0; started = false }
    })
  }
  // okunan cümle ekranda kalsın
  $effect(() => {
    if (!playing) return
    idx
    requestAnimationFrame(() => {
      document.querySelector('.sent.now')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  })
  function pause() { token++; playing = false; stopSpeaking() }
  function toggle() { playing ? pause() : playFrom(idx) }
  function seek(i) {
    i = Math.max(0, Math.min(sents.length - 1, i))
    started = true
    if (playing) playFrom(i)
    else idx = i
  }
  function setRate(r) {
    game.ttsRate = r
    save()
    if (playing) playFrom(idx)
  }

  function open(id) {
    openId = id
    picked = null
    reward = null
    idx = 0; playing = false; started = false
    options = stories[id].options.map((o, i) => ({ o, ok: i === 0 })).sort(() => Math.random() - 0.5)
  }
  if (initial) open(initial)

  function close() {
    pause()
    openId = null
  }
  function tapWord(seg) {
    if (playing) pause()
    sheetWord = seg.target ?? seg.dict
  }
  function choose(i) {
    if (picked !== null && options[picked].ok) return
    picked = i
    if (options[i].ok) reward = finishStory(openId, true)
  }
</script>

{#if !openId}
  <div class="list" style:color={t.ink}>
    <h1 class="display">Hikâyeler</h1>
    <p class="lead" style:color={t.muted}>Bir durağı bitirince o durağın hikâyesi açılır. Her kelimeye dokunabilirsin; turuncular durağın kelimeleri.</p>
    {#each [...regions].reverse() as r}
    <div class="kicker group" style:color={t.accentText}>BÖLGE {r.num} · {r.name.toLocaleUpperCase('tr')} · {r.level}</div>
    {#each r.stops as s, i}
      {@const open_ = game.doneStops.includes(s.id)}
      {@const read = game.storiesRead[s.id]}
      <button class="item" style:background={t.surface} style:border-color={t.border} disabled={!open_} onclick={() => open(s.id)}>
        <div class="num display" style:background={read ? '#27AE60' : open_ ? '#FF7A45' : t.tile} style:color={open_ ? '#14182B' : t.muted}>{i + 1}</div>
        <div class="meta">
          <div class="title">{open_ ? stories[s.id].title : 'Kilitli hikâye'}</div>
          <div class="sub" style:color={t.muted}>{s.name} · {r.level} · {read ? 'okundu ✓' : open_ ? 'yeni' : 'durağı bitir'}</div>
        </div>
        {#if !open_}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.lockIcon} stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
        {/if}
      </button>
    {/each}
    {/each}
  </div>
{:else}
  <div class="reader" style:background={t.bg} style:color={t.ink}>
    <header>
      <button class="back" onclick={close} aria-label="Hikâyelere dön" style:color={t.ink}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <span class="crumb" style:color={t.accentText}>{reg.name} · {stop.name}</span>
      {#if onSprint}
        <button class="sprintbtn" style:background={t.pillC} style:color={t.ink} onclick={() => { const id = openId; close(); onSprint(id) }}>⏱️ Sprint</button>
      {/if}
    </header>

    <div class="scroll">
      <h1 class="display">{story.title}</h1>
      <div class="info" style:color={t.muted}>{reg.level} · {sents.length} cümle · {stop.words.length} durak kelimesi</div>

      {#each paras as p}
        <p class="par">
          {#each p as s}
            <span class="sent" class:now={started && s.i === idx} style:background={started && s.i === idx ? t.pillA : null}>
              {#each s.segs as seg}
                {#if seg.target}
                  <button class="hw" style:color={t.accentText} style:border-color={t.accentText} onclick={() => tapWord(seg)}>{seg.text}</button>
                {:else if seg.dict}
                  <button class="dw" onclick={() => tapWord(seg)}>{seg.text}</button>
                {:else}{seg.text}{/if}
              {/each}
            </span>
          {/each}
        </p>
      {/each}

      <div class="quiz" style:background={t.surface} style:border-color={t.border}>
        <div class="qk" style:color={t.accentText}>ANLADIN MI?</div>
        <div class="q">{story.q}</div>
        {#each options as op, i}
          {@const st = picked === i ? (op.ok ? 'ok' : 'no') : ''}
          <button class="opt" style:background={st === 'ok' ? t.okBg : st === 'no' ? t.noBg : t.bg} style:color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.ink} style:border-color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.border} onclick={() => choose(i)}>{op.o}</button>
        {/each}
        {#if picked !== null}
          <div class="fb">
            <Fox size={40} />
            {#if options[picked].ok}
              <span>Doğru! {reward ? `+${reward.xp} XP, +${reward.gold} altın` : 'Bu hikâyeyi zaten bitirmiştin.'}</span>
            {:else}
              <span>Tam değil. Metne bir daha göz at, sonra başka bir şık dene.</span>
            {/if}
          </div>
        {/if}
      </div>
    </div>

    <div class="player" style:background={t.surface} style:border-color={t.border}>
      <div class="ctrl">
        <button class="pb" style:color={t.ink} onclick={() => seek(idx - 1)} aria-label="Önceki cümle">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="2.5" height="14" rx="1"/><path d="M19 5v14L9 12z"/></svg>
        </button>
        <button class="play" onclick={toggle} aria-label={playing ? 'Durdur' : 'Dinle'}>
          {#if playing}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#14182B"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
          {:else}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#14182B"><path d="M7 4l13 8-13 8z"/></svg>
          {/if}
        </button>
        <button class="pb" style:color={t.ink} onclick={() => seek(idx + 1)} aria-label="Sonraki cümle">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M5 5v14l10-7z"/><rect x="16.5" y="5" width="2.5" height="14" rx="1"/></svg>
        </button>
        <div class="bar">
          <input type="range" min="0" max={sents.length - 1} step="1" value={idx}
            oninput={(e) => seek(+e.currentTarget.value)}
            style:--fill="{sents.length > 1 ? (idx / (sents.length - 1)) * 100 : 0}%"
            style:--track={t.border} aria-label="Hikâyede konum" />
          <div class="pos" style:color={t.muted}>{idx + 1}/{sents.length}</div>
        </div>
      </div>
      <div class="rates">
        {#each RATES as r}
          <button class="rate" style:background={game.ttsRate === r ? t.card : 'transparent'} style:color={game.ttsRate === r ? '#FFF8EF' : t.muted} onclick={() => setRate(r)}>{r}x</button>
        {/each}
      </div>
    </div>

    <WordSheet {t} word={sheetWord} onClose={() => (sheetWord = null)} />
  </div>
{/if}

<style>
  .list{flex:1;min-height:0;overflow-y:auto;padding:max(18px, env(safe-area-inset-top)) 18px 18px}
  .kicker{font-size:12px;font-weight:800;letter-spacing:.08em}
  h1{font-size:32px;font-weight:800;margin:2px 0 6px;line-height:1.1}
  .lead{font-size:14px;margin:0 0 4px}
  .group{margin:16px 0 8px}
  .item{width:100%;display:flex;align-items:center;gap:12px;border:2px solid;border-radius:18px;padding:12px 14px;margin-bottom:10px;text-align:left}
  .item:disabled{cursor:default;opacity:.7}
  .num{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;flex-shrink:0}
  .meta{flex:1}
  .title{font-weight:800;font-size:16px}
  .sub{font-size:13px}
  .reader{position:fixed;inset:0;margin:0 auto;max-width:430px;display:flex;flex-direction:column;z-index:10}
  header{display:flex;align-items:center;gap:8px;padding:max(12px, env(safe-area-inset-top)) 12px 4px}
  .back{background:none;border:none;padding:8px;display:flex}
  .crumb{font-size:13px;font-weight:800;flex:1}
  .sprintbtn{border:none;border-radius:999px;padding:6px 12px;font-weight:800;font-size:13px;margin-right:4px}
  .scroll{flex:1;overflow-y:auto;padding:0 20px 24px}
  .info{font-size:13px;font-weight:700}
  .par{font-size:18px;line-height:1.75;margin:14px 0}
  .sent{border-radius:6px;transition:background .2s;box-decoration-break:clone;-webkit-box-decoration-break:clone}
  .hw,.dw{background:none;border:none;padding:0;font:inherit;line-height:1.2;color:inherit}
  .hw{font-weight:800;border-bottom:2px dotted}
  .dw:active{background:rgba(127,127,127,.25);border-radius:4px}
  .quiz{margin-top:20px;border:2px solid;border-radius:20px;padding:16px}
  .qk{font-size:12px;font-weight:800;letter-spacing:.08em}
  .q{font-weight:800;font-size:17px;margin:4px 0 12px}
  .opt{display:block;width:100%;text-align:left;border:2px solid;border-radius:14px;padding:12px 14px;margin-bottom:8px;font-weight:700;font-size:15px}
  .fb{display:flex;align-items:center;gap:10px;font-weight:700;font-size:14px;margin-top:6px;animation:pop .3s ease-out}
  .player{border-top:2px solid;padding:10px 14px max(12px, env(safe-area-inset-bottom));flex-shrink:0}
  .ctrl{display:flex;align-items:center;gap:6px}
  .pb{background:none;border:none;width:40px;height:44px;display:flex;align-items:center;justify-content:center}
  .play{width:52px;height:52px;border-radius:50%;border:none;background:#FF7A45;box-shadow:0 4px 0 #D9541A;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .bar{flex:1;display:flex;align-items:center;gap:8px;margin-left:6px}
  input[type=range]{flex:1;-webkit-appearance:none;appearance:none;height:28px;background:transparent}
  input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:999px;background:linear-gradient(to right,#FF7A45 var(--fill),var(--track) var(--fill))}
  input[type=range]::-moz-range-track{height:8px;border-radius:999px;background:linear-gradient(to right,#FF7A45 var(--fill),var(--track) var(--fill))}
  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#FFF8EF;border:3px solid #FF7A45;margin-top:-7px}
  input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#FFF8EF;border:3px solid #FF7A45}
  .pos{font-size:12px;font-weight:800;min-width:36px;text-align:right}
  .rates{display:flex;justify-content:space-between;margin-top:6px}
  .rate{border:none;border-radius:999px;padding:5px 10px;font-weight:800;font-size:13px}
</style>
