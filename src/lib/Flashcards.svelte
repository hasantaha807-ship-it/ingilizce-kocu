<script>
  import { rate, save } from './game.svelte.js'
  import { speak } from './speak.js'
  import Fox from './Fox.svelte'

  // words: bu oturumun kelimeleri; title: üst başlık
  let { t, words, title, onExit, onDone } = $props()

  const started = Date.now()
  let queue = $state(words.map(w => ({ ...w })).sort(() => Math.random() - 0.5))
  let total = words.length
  let finished = $state(0)
  let firstTryRight = $state(0)
  let missed = new Set()
  let flipped = $state(false)
  let combo = $state(0)
  let cheer = $state('')

  let card = $derived(queue[0])
  let progress = $derived(finished / total)

  const CHEERS = ['Süper!', 'Harika!', 'Aynen böyle!', 'Çok iyi!', 'Devam!']

  $effect(() => {
    if (card) speak(card.w)
  })

  function flip() {
    if (!flipped) flipped = true
  }

  function answer(r) {
    const w = card.w
    rate(w, r)
    save()
    if (r === 0) {
      missed.add(w)
      combo = 0
      cheer = ''
      // kelimeyi 3 kart sonra tekrar göster
      const [c, ...rest] = queue
      rest.splice(Math.min(3, rest.length), 0, c)
      queue = rest
    } else {
      if (!missed.has(w)) firstTryRight++
      finished++
      combo++
      cheer = combo >= 3 ? `x${combo} kombo` : CHEERS[Math.floor(Math.random() * CHEERS.length)]
      queue = queue.slice(1)
    }
    flipped = false
    if (queue.length === 0) {
      onDone({ seconds: Math.round((Date.now() - started) / 1000), correct: firstTryRight, total })
    }
  }

  function onKey(e) {
    if (!card) return
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipped ? answer(2) : flip() }
    else if (flipped && e.key === '1') answer(0)
    else if (flipped && e.key === '2') answer(1)
    else if (flipped && e.key === '3') answer(2)
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={onExit} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="track" style:background={t.border}><div class="fill" style:width="{progress * 100}%"></div></div>
    <div class="combo" style:color={t.accentText}>{finished}/{total}</div>
  </header>

  <div class="kicker" style:color={t.accentText}>HAFIZA KARTLARI · {title}</div>
  <div class="hint display">{flipped ? 'Ne kadar iyi bildin?' : 'Anlamını hatırlıyor musun?'}</div>

  {#if card}
    <div class="stage">
      <button class="card" class:flipped onclick={flip} aria-label={flipped ? card.tr : `${card.w}. Çevirmek için dokun`}>
        <div class="face front" style:background={t.surface} style:border-color={t.border}>
          <span class="pos" style:color={t.muted}>{card.pos}</span>
          <span class="word display">{card.w}</span>
          <span class="ex" style:color={t.muted}>“{card.ex}”</span>
          <span class="tap" style:color={t.muted}>çevirmek için dokun</span>
        </div>
        <div class="face back" style:background={t.card} style:border-color={t.card}>
          <span class="word en display">{card.w}</span>
          <span class="tr display">{card.tr}</span>
          <span class="ex2">{card.ex}</span>
          <span class="extr">{card.exTr}</span>
        </div>
      </button>
      <button class="speaker" style:background={t.pillC} onclick={() => speak(card.w)} aria-label="Kelimeyi dinle">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.ink} stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>
      </button>
      <button class="speaker s2" style:background={t.pillC} onclick={() => speak(card.ex, 0.85)} aria-label="Örnek cümleyi dinle">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.ink} stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
      </button>
    </div>
  {/if}

  <div class="foxrow">
    <Fox size={44} />
    {#if cheer}
      {#key cheer + finished}
        <div class="say" style:background={t.surface} style:border-color={t.border}>{cheer}</div>
      {/key}
    {/if}
  </div>

  <div class="actions">
    {#if flipped}
      <button class="btn no" style:background={t.noBg} style:color={t.no} onclick={() => answer(0)}>Bilmiyordum</button>
      <button class="btn mid" style:background={t.pillB} style:color={t.ink} onclick={() => answer(1)}>Zorlandım</button>
      <button class="btn ok" onclick={() => answer(2)}>Bildim</button>
    {:else}
      <button class="btn main" onclick={flip}>Çevir</button>
    {/if}
  </div>
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(14px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom))}
  header{display:flex;align-items:center;gap:12px}
  .x{background:none;border:none;padding:6px;display:flex}
  .track{flex:1;height:12px;border-radius:999px;overflow:hidden}
  .fill{height:100%;background:#27AE60;border-radius:999px;transition:width .35s ease}
  .combo{font-weight:800;font-size:13px;min-width:38px;text-align:right}
  .kicker{margin-top:18px;font-size:12px;font-weight:800;letter-spacing:.08em}
  .hint{font-size:22px;font-weight:800;margin-top:2px}
  .stage{position:relative;flex:1;display:flex;align-items:center;justify-content:center;perspective:1200px;margin:14px 0}
  .card{position:relative;width:100%;height:min(380px,100%);border:none;padding:0;background:none;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
  .card.flipped{transform:rotateY(180deg)}
  .face{position:absolute;inset:0;border-radius:26px;border:2px solid;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .back{transform:rotateY(180deg);color:#FFF8EF}
  .pos{font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}
  .word{font-size:44px;font-weight:800;line-height:1}
  .en{font-size:24px;color:#FFB08F}
  .tr{font-size:36px;font-weight:800;line-height:1.1;text-align:center}
  .ex{font-size:17px;text-align:center;font-style:italic}
  .ex2{font-size:17px;text-align:center;margin-top:6px}
  .extr{font-size:15px;text-align:center;color:#C9CBD6}
  .tap{position:absolute;bottom:18px;font-size:12px;font-weight:700}
  .speaker{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:14px;border:none;display:flex;align-items:center;justify-content:center;z-index:3}
  .s2{right:66px}
  .foxrow{display:flex;align-items:center;gap:10px;min-height:52px}
  .say{border:2px solid;border-radius:14px;padding:6px 12px;font-weight:800;font-size:14px;animation:pop .35s ease-out}
  .actions{display:flex;gap:10px;margin-top:10px}
  .btn{flex:1;height:56px;border:none;border-radius:16px;font-weight:800;font-size:16px}
  .btn:active{transform:translateY(3px)}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
  .ok{background:#27AE60;color:#FFFFFF;box-shadow:0 5px 0 #1C8048}
  .no,.mid{box-shadow:0 5px 0 rgba(0,0,0,.15)}
</style>
