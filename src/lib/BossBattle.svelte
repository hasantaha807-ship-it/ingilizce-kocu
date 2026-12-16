<script>
  import { rate, save } from './game.svelte.js'
  import { findGap } from './gap.js'
  import { speak, stopSpeaking } from './speak.js'
  import { shuffle } from './sentences.js'
  import Fox from './Fox.svelte'
  import { dersler } from './data/dilbilgisi.js'

  let { t, region, onExit, onDone } = $props()

  const N = 15
  const HEARTS = 3
  const TIME = { en2tr: 10, tr2en: 10, cloze: 14, listen: 12, gram: 18 }
  const COLORS = { kampus: ['#7C6BD6', '#5A4BB0'], sehir: ['#2BA39A', '#1D7A73'], liman: ['#2F6FB5', '#1C4A80'] }
  const [body, dark] = COLORS[region.id] ?? COLORS.kampus
  const NAMES = { kampus: 'Final Sınavı Canavarı', sehir: 'Bürokrasi Ejderhası', liman: 'Dilbilgisi Krakeni' }

  // ---- soruları hazırla ----
  const all = region.stops.flatMap(s => s.words)
  function distractors(w, key, n = 3) {
    const same = shuffle(all.filter(x => x.w !== w.w && x.pos === w.pos && x[key] !== w[key]))
    const other = shuffle(all.filter(x => x.w !== w.w && x.pos !== w.pos && x[key] !== w[key]))
    const out = []
    for (const x of [...same, ...other]) {
      if (out.length >= n) break
      if (!out.some(y => y[key] === x[key])) out.push(x)
    }
    return out
  }
  function build() {
    const types = ['en2tr', 'tr2en', 'cloze', 'listen']
    // Dilbilgisi bölgesinde 15 sorunun 5'i dilbilgisi
    const gramPool = region.stops.flatMap(s => dersler[s.id]?.items ?? [])
    const G = gramPool.length ? 5 : 0
    const wordQs = shuffle(all).slice(0, N - G).map((w, i) => {
      let type = types[i % 4]
      let gap = null
      if (type === 'cloze') {
        gap = findGap(w.ex, w.w)
        if (!gap || gap.answer.toLowerCase() !== w.w.toLowerCase()) type = 'en2tr'
      }
      const key = type === 'en2tr' ? 'tr' : 'w'
      const opts = shuffle([w, ...distractors(w, key)]).map(x => ({ label: x[key], ok: x.w === w.w }))
      return { w, type, gap, opts }
    })
    const gramQs = shuffle(gramPool).slice(0, G).map(it => ({
      w: null, type: 'gram', it, opts: shuffle(it.o.map((x, k) => ({ label: x, ok: k === 0 }))),
    }))
    return shuffle([...wordQs, ...gramQs])
  }
  const qs = build()

  const started = Date.now()
  let i = $state(0)
  let hearts = $state(HEARTS)
  let correct = $state(0)
  let picked = $state(null)      // seçilen şık indeksi ya da 'time'
  let left = $state(10)
  let hit = $state(false)
  let hurt = $state(false)
  let gloat = $state(false)      // yanlışta canavar sevinir
  let taunt = $state('')
  let phase = $state('intro')    // 'intro' | 'fight'
  let timer

  let q = $derived(qs[i])
  let hp = $derived(N - correct)

  function startQ() {
    picked = null
    left = TIME[q.type]
    clearInterval(timer)
    if (q.type === 'listen') setTimeout(() => speak(q.w.w, 0.9), 200)
    if (q.type === 'en2tr') setTimeout(() => speak(q.w.w, 0.95), 200)
    timer = setInterval(() => {
      left = Math.max(0, left - 0.1)
      if (left <= 0) answer('time')
    }, 100)
  }
  function begin() { phase = 'fight'; startQ() }

  function answer(k) {
    if (picked !== null) return
    clearInterval(timer)
    picked = k
    const ok = k !== 'time' && q.opts[k].ok
    if (ok) {
      correct++
      hit = true; setTimeout(() => (hit = false), 450)
    } else {
      hearts--
      hurt = true; setTimeout(() => (hurt = false), 450)
      gloat = true
      taunt = (k === 'time' ? TAUNT_TIME : TAUNT)[Math.floor(Math.random() * (k === 'time' ? TAUNT_TIME : TAUNT).length)]
      setTimeout(() => (gloat = false), 1400)
      if (q.w) { rate(q.w.w, 0); save() }   // takıldığın kelime tekrar listesine girer
    }
    setTimeout(next, ok ? 700 : 1500)
  }
  function next() {
    if (hearts <= 0) return end(false)
    if (i + 1 >= qs.length) return end(true)
    i++
    startQ()
  }
  function end(won) {
    clearInterval(timer)
    stopSpeaking()
    onDone({ regionId: region.id, won, correct, total: qs.length, hearts, seconds: Math.round((Date.now() - started) / 1000) })
  }
  $effect(() => () => clearInterval(timer))

  const TAUNT = ['Hah! 😈', 'Bilemedin!', 'Hehehe!', 'Çalış biraz!', 'Bu kolaydı!', 'Muhahaha!']
  const TAUNT_TIME = ['Tık tak! ⏰', 'Çok yavaşsın!', 'Süre bitti, hehe!']
  const PROMPT = { en2tr: 'Türkçesi hangisi?', tr2en: 'İngilizcesi hangisi?', cloze: 'Boşluğa hangisi gelir?', listen: 'Duyduğun kelime hangisi?', gram: 'Dilbilgisi: boşluğa hangisi gelir?' }
</script>

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={() => { clearInterval(timer); stopSpeaking(); onExit() }} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="hearts" aria-label="{hearts} can">
      {#each Array(HEARTS) as _, k}<span class:lost={k >= hearts}>❤️</span>{/each}
    </div>
    <div class="kick" style:color={t.accentText}>BÖLGE FİNALİ</div>
  </header>

  <div class="arena">
    <div class="boss" class:hit class:gloat>
      {#if gloat}<div class="bubble" style:background={t.surface} style:border-color={body} style:color={t.ink}>{taunt}</div>{/if}
      <svg width="150" height="130" viewBox="0 0 150 130" aria-hidden="true">
        <ellipse cx="75" cy="124" rx="50" ry="6" fill="#000" opacity=".25"/>
        {#if region.id === 'liman'}
          <!-- kraken dokunaçları -->
          <path d="M34 100 Q8 108 6 126 Q16 112 34 116 Z M50 112 Q40 126 46 130 Q52 122 62 118 Z M100 112 Q110 126 104 130 Q98 122 88 118 Z M116 100 Q142 108 144 126 Q134 112 116 116 Z" fill={dark}/>
          {#each [[14,118],[24,113],[136,118],[126,113]] as [cx, cy]}<circle {cx} {cy} r="2" fill={body}/>{/each}
        {:else}
          <path d="M38 40 L28 8 L54 30 Z" fill={dark}/><path d="M112 40 L122 8 L96 30 Z" fill={dark}/>
        {/if}
        <path d="M20 80 Q20 26 75 26 Q130 26 130 80 Q130 122 75 122 Q20 122 20 80 Z" fill={body}/>
        <path d="M30 96 Q75 118 120 96 Q112 116 75 118 Q38 116 30 96 Z" fill={dark} opacity=".5"/>
        {#if gloat}
          <!-- kahkaha: kısık mutlu gözler, kocaman ağız -->
          <path d="M43 70 Q55 56 67 70 M83 70 Q95 56 107 70" fill="none" stroke="#14182B" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M40 48 L64 54 M110 48 L86 54" stroke="#14182B" stroke-width="5" stroke-linecap="round"/>
          <path d="M44 86 Q75 92 106 86 Q100 120 75 120 Q50 120 44 86 Z" fill="#14182B"/>
          <path d="M56 88 L60 97 L64 89 M86 89 L90 97 L94 88" fill="#FFFFFF"/>
          <ellipse cx="75" cy="112" rx="13" ry="6" fill="#EB5757"/>
          <circle cx="36" cy="84" r="6" fill="#FF8FA3" opacity=".55"/><circle cx="114" cy="84" r="6" fill="#FF8FA3" opacity=".55"/>
        {:else}
          <circle cx="55" cy="68" r="12" fill="#FFFFFF"/><circle cx="95" cy="68" r="12" fill="#FFFFFF"/>
          <circle cx={hit ? 52 : 57} cy="70" r="5.5" fill="#14182B"/><circle cx={hit ? 92 : 97} cy="70" r="5.5" fill="#14182B"/>
          <path d="M40 50 L66 58 M110 50 L84 58" stroke="#14182B" stroke-width="5" stroke-linecap="round"/>
          <path d="M52 94 Q75 {hit ? 86 : 104} 98 94" fill="none" stroke="#14182B" stroke-width="5" stroke-linecap="round"/>
          <path d="M60 96 L64 104 L68 97 M82 97 L86 104 L90 96" fill="#FFFFFF"/>
        {/if}
      </svg>
      <div class="bname" style:color={t.muted}>{NAMES[region.id] ?? 'Canavar'}</div>
      <div class="hp" style:background={t.border}><div style:width="{(hp / N) * 100}%" style:background={hp > 5 ? '#EB5757' : '#F2994A'}></div></div>
    </div>
    <div class="fox" class:hurt><Fox size={56} /></div>
  </div>

  {#if phase === 'intro'}
    <div class="intro">
      <h1 class="display">{region.name} finali</h1>
      <p style:color={t.muted}>Bölgenin 80 kelimesinden karışık {N} soru: anlam, boşluk ve dinleme{region.grammarRegion ? ', üstelik 5 dilbilgisi sorusu' : ''}. Her soru için süren kısıtlı. <b>3 canın</b> var; her doğru cevap canavara bir darbe.</p>
      <button class="btn main" onclick={begin}>Savaşa başla ⚔️</button>
    </div>
  {:else}
    <div class="timer" style:background={t.border}><div style:width="{(left / TIME[q.type]) * 100}%" style:background={left < 3 ? '#EB5757' : '#2F80ED'}></div></div>
    <div class="ptitle" style:color={t.accentText}>{i + 1}/{qs.length} · {PROMPT[q.type]}</div>
    <div class="prompt" style:background={t.surface} style:border-color={t.border}>
      {#if q.type === 'en2tr'}
        <span class="big display">{q.w.w}</span>
        <button class="spk" style:background={t.pillC} onclick={() => speak(q.w.w, 0.95)} aria-label="Dinle">🔊</button>
      {:else if q.type === 'tr2en'}
        <span class="big display">{q.w.tr}</span>
      {:else if q.type === 'gram'}
        {@const segs = q.it.q.split('___')}
        {@const fills = q.it.o[0].split(' / ')}
        <span class="sent">{#each segs as seg, k}{seg}{#if k < segs.length - 1}<b class="blank" style:border-color={t.accentText}>{picked !== null ? fills[k] : '_____'}</b>{/if}{/each}</span>
      {:else if q.type === 'cloze'}
        <span class="sent">{q.w.ex.slice(0, q.gap.start)}<b class="blank" style:border-color={t.accentText}>{picked !== null ? q.gap.answer : '_____'}</b>{q.w.ex.slice(q.gap.end)}</span>
      {:else}
        <button class="listen" onclick={() => speak(q.w.w, 0.9)} aria-label="Tekrar dinle">🔊</button>
        <span class="lhint" style:color={t.muted}>Tekrar dinlemek için dokun</span>
      {/if}
    </div>
    <div class="opts">
      {#each q.opts as op, k}
        {@const st = picked === null ? '' : op.ok ? 'ok' : picked === k ? 'no' : ''}
        <button class="opt" disabled={picked !== null}
          style:background={st === 'ok' ? t.okBg : st === 'no' ? t.noBg : t.surface}
          style:border-color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.border}
          style:color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.ink}
          onclick={() => answer(k)}>{op.label}</button>
      {/each}
    </div>
    {#if picked === 'time'}<div class="tout" style:color={t.no}>Süre doldu! Doğrusu yeşil olan.</div>{/if}
  {/if}
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(14px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));overflow-y:auto}
  header{display:flex;align-items:center;gap:10px}
  .x{background:none;border:none;padding:6px;display:flex}
  .hearts{display:flex;gap:2px;font-size:20px}
  .hearts .lost{filter:grayscale(1);opacity:.3}
  .kick{margin-left:auto;font-size:12px;font-weight:800;letter-spacing:.08em}
  .arena{position:relative;display:flex;justify-content:center;margin-top:4px}
  .boss{display:flex;flex-direction:column;align-items:center;animation:bob 2.4s ease-in-out infinite}
  .boss.hit{animation:hitshake .45s}
  @keyframes hitshake{0%,100%{transform:translateX(0)}20%{transform:translateX(-10px) rotate(-4deg)}60%{transform:translateX(10px) rotate(4deg)}}
  .boss{position:relative}
  .boss.gloat{animation:laugh .35s ease-in-out 4}
  @keyframes laugh{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-12px) rotate(-5deg)}70%{transform:translateY(-6px) rotate(5deg)}}
  .bubble{position:absolute;right:-78px;top:6px;border:2px solid;border-radius:14px 14px 14px 4px;padding:6px 10px;font-weight:800;font-size:14px;white-space:nowrap;animation:pop .25s ease-out;z-index:2}
  .bname{font-size:12px;font-weight:800;margin-top:-4px}
  .hp{width:170px;height:10px;border-radius:999px;overflow:hidden;margin-top:4px}
  .hp div{height:100%;border-radius:999px;transition:width .3s}
  .fox{position:absolute;left:6px;bottom:6px}
  .fox.hurt{animation:hitshake .45s;filter:drop-shadow(0 0 8px #EB5757)}
  .intro{text-align:center;margin-top:10px}
  .intro h1{font-size:26px;margin:4px 0}
  .intro p{font-size:14px;line-height:1.5}
  .btn{width:100%;height:56px;border:none;border-radius:16px;font-weight:800;font-size:17px;margin-top:8px}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
  .timer{height:8px;border-radius:999px;overflow:hidden;margin-top:12px}
  .timer div{height:100%;border-radius:999px;transition:width .1s linear}
  .ptitle{font-size:12px;font-weight:800;letter-spacing:.06em;margin-top:10px}
  .prompt{border:2px solid;border-radius:18px;padding:14px;margin-top:8px;min-height:72px;display:flex;align-items:center;justify-content:center;gap:12px;text-align:center}
  .big{font-size:28px;font-weight:800}
  .spk{border:none;border-radius:12px;width:40px;height:40px;font-size:18px}
  .sent{font-size:17px;font-weight:700;line-height:1.5}
  .blank{border-bottom:3px solid;padding:0 4px}
  .listen{width:64px;height:64px;border-radius:50%;border:none;background:#FF7A45;font-size:26px;box-shadow:0 4px 0 #D9541A}
  .lhint{font-size:12px;font-weight:700}
  .opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
  .opt{border:2px solid;border-radius:16px;padding:12px 8px;font-weight:800;font-size:15px;min-height:58px;line-height:1.2}
  .opt:disabled{cursor:default}
  .tout{text-align:center;font-weight:800;font-size:14px;margin-top:10px}
</style>
