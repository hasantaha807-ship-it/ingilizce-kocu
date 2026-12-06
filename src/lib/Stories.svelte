<script>
  import { region } from './data/kampus.js'
  import { stories } from './data/kampus-stories.js'
  import { game, finishStory } from './game.svelte.js'
  import { speak } from './speak.js'
  import WordSheet from './WordSheet.svelte'
  import Fox from './Fox.svelte'

  let { t, initial = null, onReading } = $props()

  let openId = $state(null)
  let sheetWord = $state(null)
  let picked = $state(null)
  let reward = $state(null)
  let reading = $state(false)

  const RX = /\[([^\]|]+)(?:\|([^\]]+))?\]/g

  function parse(par, words) {
    const out = []
    let last = 0
    for (const m of par.matchAll(RX)) {
      if (m.index > last) out.push({ text: par.slice(last, m.index) })
      const key = (m[2] || m[1]).toLowerCase()
      out.push({ text: m[1], word: words.find(w => w.w === key) })
      last = m.index + m[0].length
    }
    if (last < par.length) out.push({ text: par.slice(last) })
    return out
  }
  const plain = par => par.replace(RX, '$1')

  let stop = $derived(region.stops.find(s => s.id === openId))
  let story = $derived(openId ? stories[openId] : null)
  let paras = $derived(story ? story.text.map(p => parse(p, stop.words)) : [])
  let options = $state([])

  function open(id) {
    openId = id
    picked = null
    reward = null
    options = stories[id].options.map((o, i) => ({ o, ok: i === 0 })).sort(() => Math.random() - 0.5)
    onReading?.(true)
  }
  if (initial) open(initial)

  function close() {
    window.speechSynthesis?.cancel()
    reading = false
    openId = null
    onReading?.(false)
  }
  function readAll() {
    if (reading) { window.speechSynthesis?.cancel(); reading = false; return }
    const u = story.text.map(plain).join(' ')
    speak(u, 0.88)
    reading = true
    const check = setInterval(() => {
      if (!window.speechSynthesis?.speaking) { reading = false; clearInterval(check) }
    }, 500)
  }
  function choose(i) {
    if (picked !== null && options[picked].ok) return
    picked = i
    if (options[i].ok) reward = finishStory(openId, true)
  }
</script>

{#if !openId}
  <div class="list" style:color={t.ink}>
    <div class="kicker" style:color={t.accentText}>BÖLGE 1 · KAMPÜS</div>
    <h1 class="display">Hikâyeler</h1>
    <p class="lead" style:color={t.muted}>Bir durağı bitirince o durağın hikâyesi açılır. İçindeki renkli kelimelere dokun.</p>
    {#each region.stops as s, i}
      {@const open_ = game.doneStops.includes(s.id)}
      {@const read = game.storiesRead[s.id]}
      <button class="item" style:background={t.surface} style:border-color={t.border} disabled={!open_} onclick={() => open(s.id)}>
        <div class="num display" style:background={read ? '#27AE60' : open_ ? '#FF7A45' : t.tile} style:color={open_ ? '#14182B' : t.muted}>{i + 1}</div>
        <div class="meta">
          <div class="title">{open_ ? stories[s.id].title : 'Kilitli hikâye'}</div>
          <div class="sub" style:color={t.muted}>{s.name} · A2 · {read ? 'okundu ✓' : open_ ? 'yeni' : 'durağı bitir'}</div>
        </div>
        {#if !open_}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.lockIcon} stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
        {/if}
      </button>
    {/each}
  </div>
{:else}
  <div class="reader" style:background={t.bg} style:color={t.ink}>
    <header>
      <button class="back" onclick={close} aria-label="Hikâyelere dön" style:color={t.ink}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <span class="crumb" style:color={t.accentText}>Kampüs · {stop.name}</span>
    </header>
    <div class="scroll">
      <h1 class="display">{story.title}</h1>
      <div class="info" style:color={t.muted}>A2 · ~1 dk · {stop.words.length} kelime</div>
      <button class="listen" style:background={t.pillC} onclick={readAll}>
        {#if reading}
          <svg width="18" height="18" viewBox="0 0 24 24" fill={t.ink}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg> Durdur
        {:else}
          <svg width="18" height="18" viewBox="0 0 24 24" fill={t.ink}><path d="M7 4l13 8-13 8z"/></svg> Hikâyeyi dinle
        {/if}
      </button>
      {#each paras as p}
        <p class="par">
          {#each p as seg}
            {#if seg.word}
              <button class="hw" style:color={t.accentText} style:border-color={t.accentText} onclick={() => (sheetWord = seg.word)}>{seg.text}</button>
            {:else}{seg.text}{/if}
          {/each}
        </p>
      {/each}

      <div class="quiz" style:background={t.surface} style:border-color={t.border}>
        <div class="qk" style:color={t.accentText}>ANLADIN MI?</div>
        <div class="q">{story.q}</div>
        {#each options as op, i}
          {@const st = picked === i ? (op.ok ? 'ok' : 'no') : ''}
          <button class="opt {st}" style:background={st === 'ok' ? t.okBg : st === 'no' ? t.noBg : t.bg} style:color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.ink} style:border-color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.border} onclick={() => choose(i)}>{op.o}</button>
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
    <WordSheet {t} word={sheetWord} onClose={() => (sheetWord = null)} />
  </div>
{/if}

<style>
  .list{flex:1;min-height:0;overflow-y:auto;padding:max(18px, env(safe-area-inset-top)) 18px 18px}
  .kicker{font-size:12px;font-weight:800;letter-spacing:.08em}
  h1{font-size:32px;font-weight:800;margin:2px 0 6px;line-height:1.1}
  .lead{font-size:14px;margin:0 0 14px}
  .item{width:100%;display:flex;align-items:center;gap:12px;border:2px solid;border-radius:18px;padding:12px 14px;margin-bottom:10px;text-align:left}
  .item:disabled{cursor:default;opacity:.7}
  .num{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;flex-shrink:0}
  .meta{flex:1}
  .title{font-weight:800;font-size:16px}
  .sub{font-size:13px}
  .reader{position:fixed;inset:0;margin:0 auto;max-width:430px;display:flex;flex-direction:column;z-index:10}
  header{display:flex;align-items:center;gap:8px;padding:max(12px, env(safe-area-inset-top)) 12px 4px}
  .back{background:none;border:none;padding:8px;display:flex}
  .crumb{font-size:13px;font-weight:800}
  .scroll{flex:1;overflow-y:auto;padding:0 20px max(24px, env(safe-area-inset-bottom))}
  .info{font-size:13px;font-weight:700}
  .listen{margin:12px 0 6px;border:none;border-radius:999px;padding:8px 16px;display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:14px}
  .par{font-size:18px;line-height:1.7;margin:12px 0}
  .hw{background:none;border:none;border-bottom:2px dotted;padding:0;font:inherit;font-weight:800;line-height:1.2}
  .quiz{margin-top:20px;border:2px solid;border-radius:20px;padding:16px}
  .qk{font-size:12px;font-weight:800;letter-spacing:.08em}
  .q{font-weight:800;font-size:17px;margin:4px 0 12px}
  .opt{display:block;width:100%;text-align:left;border:2px solid;border-radius:14px;padding:12px 14px;margin-bottom:8px;font-weight:700;font-size:15px}
  .fb{display:flex;align-items:center;gap:10px;font-weight:700;font-size:14px;margin-top:6px;animation:pop .3s ease-out}
</style>
