<script>
  import { speak } from './speak.js'
  import Fox from './Fox.svelte'

  // words: oynanacak kelime havuzu ({ w, tr })
  let { t, words, title, best = 0, onExit, onDone } = $props()

  const ROWS = 5
  const TIME = 60
  const WAVE_BONUS = 2              // dalga bitince eklenen süre

  let phase = $state('ready')     // 'ready' | 'play'
  let timeLeft = $state(TIME)
  let matched = $state(0)
  let combo = $state(0)
  let bonus = $state('')
  let left = $state([])            // [{ key, w }]
  let right = $state([])           // [{ key, w }]
  let sel = $state(null)           // { side, i }
  let flash = $state({})           // key → 'ok' | 'no'
  let waves = $state(0)
  let busy = false                 // dalga geçişi sürüyor
  let queue = []
  let n = 0
  let timer
  let startedAt = 0

  function shuffle(a) {
    a = [...a]
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
    return a
  }
  // Tahtada olmayan, Türkçesi de tahtadakilerle karışmayan bir sonraki kelime
  function nextWord(exclude) {
    for (let tries = 0; tries < words.length * 2; tries++) {
      if (!queue.length) queue = shuffle(words)
      const w = queue.shift()
      if (!exclude.some(x => x.w === w.w || x.tr === w.tr)) return w
    }
    return null
  }
  function onBoard() {
    return [...left.map(x => x.w), ...right.map(x => x.w)].filter(Boolean)
  }

  // Bir dalga = 5 çift. Eşleşen çiftler kaybolur; 5'i de bitince yeni dalga gelir.
  function newWave() {
    const picked = []
    for (let i = 0; i < ROWS; i++) {
      const w = nextWord(picked)
      if (w) picked.push(w)
    }
    left = picked.map(w => ({ key: ++n, w, gone: false }))
    right = shuffle(picked).map(w => ({ key: ++n, w, gone: false }))
    sel = null
    busy = false
  }

  function start() {
    queue = shuffle(words)
    newWave()
    matched = 0; combo = 0; waves = 0; timeLeft = TIME
    phase = 'play'
    startedAt = Date.now()
    timer = setInterval(() => {
      if (busy) return                      // dalga geçişinde süre durur
      timeLeft = Math.max(0, timeLeft - 0.1)
      if (timeLeft <= 0) end()
    }, 100)
  }
  function end() {
    clearInterval(timer)
    onDone({ matched, seconds: Math.round((Date.now() - startedAt) / 1000) })
  }
  $effect(() => () => clearInterval(timer))

  function showBonus(txt) {
    bonus = txt
    clearTimeout(bonusT)
    bonusT = setTimeout(() => (bonus = ''), 1000)
  }
  let bonusT

  function tap(side, i) {
    if (phase !== 'play' || busy) return
    const item = (side === 'L' ? left : right)[i]
    if (!item?.w || item.gone) return
    if (side === 'L') speak(item.w.w, 1.05)
    if (!sel || sel.side === side) { sel = { side, i }; return }
    const L = side === 'L' ? i : sel.i
    const R = side === 'R' ? i : sel.i
    const a = left[L], b = right[R]
    sel = null
    if (a.w.w === b.w.w) {
      matched++
      combo++
      flash = { ...flash, [a.key]: 'ok', [b.key]: 'ok' }
      if (combo % 5 === 0) { timeLeft = Math.min(TIME, timeLeft + 3); showBonus('+3 sn kombo') }
      left[L].gone = true; right[R].gone = true   // yeşil yanıp sönerek kaybolur
      if (left.every(x => x.gone)) {
        // son çift de eşleşti → yeni dalga
        busy = true
        waves++
        setTimeout(() => {
          timeLeft = Math.min(TIME, timeLeft + WAVE_BONUS)
          showBonus(combo % 5 === 0 ? `+${WAVE_BONUS + 3} sn · dalga ${waves + 1}` : `+${WAVE_BONUS} sn · dalga ${waves + 1}`)
          newWave()
        }, 520)
      }
    } else {
      combo = 0
      timeLeft = Math.max(0, timeLeft - 3)
      showBonus('−3 sn')
      flash = { ...flash, [a.key]: 'no', [b.key]: 'no' }
      setTimeout(() => { flash = { ...flash, [a.key]: undefined, [b.key]: undefined } }, 450)
    }
  }

  let mult = $derived(combo >= 10 ? 3 : combo >= 5 ? 2 : 1)
  let pct = $derived((timeLeft / TIME) * 100)
</script>

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={() => { clearInterval(timer); onExit() }} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="track" style:background={t.border}>
      <div class="fill" style:width="{pct}%" style:background={timeLeft < 10 ? '#EB5757' : '#2F80ED'}></div>
    </div>
    <div class="time" style:color={timeLeft < 10 ? '#EB5757' : t.ink}>{Math.ceil(timeLeft)} sn</div>
  </header>

  <div class="kicker" style:color={t.accentText}>EŞLEŞTİRME YARIŞI · {title}</div>

  {#if phase === 'ready'}
    <div class="intro">
      <Fox size={96} />
      <h1 class="display">60 saniye, kaç çift?</h1>
      <p style:color={t.muted}>İngilizce kelimeyi Türkçesiyle eşleştir. Eşleşen çiftler kaybolur; 5'ini de bitirince yeni dalga gelir ve <b>+2 saniye</b> kazanırsın. Art arda 5 doğru <b>+3 saniye</b>, her yanlış <b>−3 saniye</b>.</p>
      {#if best > 0}<p class="best" style:color={t.accentText}>Rekorun: {best} çift</p>{/if}
      <button class="btn main" onclick={start}>Başla</button>
    </div>
  {:else}
    <div class="stats">
      <div class="score display">{matched}</div>
      <div class="lbl" style:color={t.muted}>çift · dalga {waves + 1}</div>
      {#if combo >= 2}<div class="combo" style:color={t.accentText}>{combo} kombo{mult > 1 ? ` · x${mult}` : ''}</div>{/if}
      {#if bonus}<div class="bonus" class:minus={bonus.startsWith('−')}>{bonus}</div>{/if}
    </div>

    <div class="board">
      <div class="col">
        {#each left as it, i (it.key)}
          <button class="tile en" class:sel={sel?.side === 'L' && sel.i === i} class:gone={it.gone} class:ok={flash[it.key] === 'ok'} class:no={flash[it.key] === 'no'}
            style:background={t.surface} style:border-color={sel?.side === 'L' && sel.i === i ? '#FF7A45' : t.border} style:color={t.ink}
            disabled={!it.w || it.gone} onclick={() => tap('L', i)}>{it.w?.w ?? ''}</button>
        {/each}
      </div>
      <div class="col">
        {#each right as it, i (it.key)}
          <button class="tile tr" class:sel={sel?.side === 'R' && sel.i === i} class:gone={it.gone} class:ok={flash[it.key] === 'ok'} class:no={flash[it.key] === 'no'}
            style:background={t.surface} style:border-color={sel?.side === 'R' && sel.i === i ? '#FF7A45' : t.border} style:color={t.ink}
            disabled={!it.w || it.gone} onclick={() => tap('R', i)}>{it.w?.tr ?? ''}</button>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(14px, env(safe-area-inset-top)) 16px max(18px, env(safe-area-inset-bottom))}
  header{display:flex;align-items:center;gap:12px}
  .x{background:none;border:none;padding:6px;display:flex}
  .track{flex:1;height:12px;border-radius:999px;overflow:hidden}
  .fill{height:100%;border-radius:999px;transition:width .1s linear}
  .time{font-weight:800;font-size:14px;min-width:44px;text-align:right}
  .kicker{margin-top:16px;font-size:12px;font-weight:800;letter-spacing:.08em}
  .intro{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;padding:0 8px}
  .intro h1{font-size:30px;margin:0}
  .intro p{margin:0;font-size:15px;line-height:1.5}
  .best{font-weight:800}
  .btn{width:100%;height:56px;border:none;border-radius:16px;font-weight:800;font-size:17px;margin-top:14px}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
  .stats{position:relative;display:flex;align-items:baseline;gap:8px;margin:8px 0 12px;min-height:44px}
  .score{font-size:40px;font-weight:800;line-height:1}
  .lbl{font-weight:800}
  .combo{margin-left:auto;font-weight:800;font-size:15px;animation:pop .25s ease-out}
  .bonus{position:absolute;right:0;top:-10px;white-space:nowrap;font-weight:800;color:#27AE60;animation:pop .3s ease-out}
  .bonus.minus{color:#EB5757}
  .board{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .col{display:grid;grid-template-rows:repeat(5,1fr);gap:10px}
  .tile{border:2px solid;border-radius:16px;font-weight:800;font-size:16px;padding:6px 8px;line-height:1.15;box-shadow:0 4px 0 rgba(0,0,0,.15);animation:pop .25s ease-out;word-break:break-word;min-height:56px}
  .tile.tr{font-size:14px;font-weight:700}
  .tile.sel{transform:translateY(-2px);box-shadow:0 6px 0 #D9541A}
  .tile.ok{background:#27AE60!important;border-color:#27AE60!important;color:#FFFFFF!important;transform:scale(.92);transition:transform .2s}
  .tile.no{background:#EB5757!important;border-color:#EB5757!important;color:#FFFFFF!important;animation:shake .35s}
  .tile.gone{opacity:0;transform:scale(.6);pointer-events:none;transition:opacity .25s .12s,transform .25s .12s}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
</style>
