<script>
  import { allStories } from './data/regions.js'
  import { sprintSorular, TIP_AD } from './data/sprint-sorular.js'
  import { game } from './game.svelte.js'
  import { shuffle } from './sentences.js'
  import Fox from './Fox.svelte'

  let { t, storyId, onExit, onDone } = $props()

  const story = allStories[storyId]
  const paras = story.text.map(p => p.replace(/\[([^\]|]+)(?:\|[^\]]+)?\]/g, '$1'))
  const wordCount = paras.join(' ').split(/\s+/).filter(Boolean).length
  const questions = sprintSorular[storyId].map(q => ({ ...q, opts: shuffle(q.o.map((o, i) => ({ o, ok: i === 0 }))) }))
  const last = (game.sprints[storyId] ?? []).at(-1)

  let phase = $state('intro')   // 'intro' | 'read' | 'quiz'
  let startAt = 0
  let readSec = $state(0)
  let tick
  let qi = $state(0)
  let picked = $state(null)
  let score = $state(0)

  function start() {
    phase = 'read'
    startAt = Date.now()
    tick = setInterval(() => (readSec = Math.floor((Date.now() - startAt) / 1000)), 250)
  }
  function finishReading() {
    clearInterval(tick)
    readSec = Math.max(1, (Date.now() - startAt) / 1000)
    phase = 'quiz'
  }
  $effect(() => () => clearInterval(tick))

  let wpm = $derived(Math.round(wordCount / (readSec / 60)))
  let q = $derived(questions[qi])
  function choose(i) {
    if (picked !== null) return
    picked = i
    if (q.opts[i].ok) score++
  }
  function next() {
    if (qi + 1 < questions.length) { qi++; picked = null; return }
    onDone({ storyId, wpm, score, seconds: Math.round(readSec) + 30, total: questions.length })
  }
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
</script>

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={() => { clearInterval(tick); onExit() }} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="kick" style:color={t.accentText}>OKUMA SPRİNTİ</div>
    {#if phase === 'read'}<div class="clock">⏱️ {mmss(readSec)}</div>{/if}
  </header>

  {#if phase === 'intro'}
    <div class="intro">
      <Fox size={84} />
      <h1 class="display">{story.title}</h1>
      <div class="meta" style:color={t.muted}>{wordCount} kelime · 3 sınav tipi soru</div>
      <div class="rules" style:background={t.surface} style:border-color={t.border}>
        <p>📖 Kendi normal hızınla, <b>anlayarak</b> oku. Süre sen başlayınca işlemeye başlar.</p>
        <p>🙈 "Bitirdim" dedikten sonra metin kapanır; sorulara metne bakmadan cevap verirsin.</p>
        <p>📈 Sonunda dakikadaki kelime sayın ve anlama puanın çıkar. Amaç hız değil, <b>anlayarak hız</b>.</p>
      </div>
      {#if last}<div class="last" style:color={t.muted}>Son denemen: {last.wpm} kelime/dk · {last.score}/3 doğru</div>{/if}
      <button class="btn main" onclick={start}>Okumaya başla</button>
    </div>
  {:else if phase === 'read'}
    <div class="text">
      <h2 class="display">{story.title}</h2>
      {#each paras as p}<p>{p}</p>{/each}
    </div>
    <div class="dock" style:background={t.bg}>
      <button class="btn ok" onclick={finishReading}>Bitirdim</button>
    </div>
  {:else}
    <div class="speed" style:background={t.surface} style:border-color={t.border}>
      <div><b class="display">{wpm}</b><span style:color={t.muted}>kelime/dk</span></div>
      <div><b class="display">{mmss(readSec)}</b><span style:color={t.muted}>süre</span></div>
      <div><b class="display">{qi + 1}/3</b><span style:color={t.muted}>soru</span></div>
    </div>
    <div class="qtype" style:color={t.accentText}>{TIP_AD[q.tip].toLocaleUpperCase('tr')}</div>
    <div class="qtext">{q.q}</div>
    <div class="opts">
      {#each q.opts as op, i}
        {@const st = picked === null ? '' : op.ok ? 'ok' : picked === i ? 'no' : ''}
        <button class="opt" disabled={picked !== null}
          style:background={st === 'ok' ? t.okBg : st === 'no' ? t.noBg : t.surface}
          style:border-color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.border}
          style:color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.ink}
          onclick={() => choose(i)}>{op.o}</button>
      {/each}
    </div>
    {#if picked !== null}
      <div class="dock" style:background={t.bg}>
        <button class="btn {q.opts[picked].ok ? 'ok' : 'main'}" onclick={next}>{qi + 1 < questions.length ? 'Sonraki soru' : 'Sonucu gör'}</button>
      </div>
    {/if}
  {/if}
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(14px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom));overflow-y:auto}
  header{display:flex;align-items:center;gap:10px}
  .x{background:none;border:none;padding:6px;display:flex}
  .kick{font-size:12px;font-weight:800;letter-spacing:.08em;flex:1}
  .clock{font-weight:800;font-size:14px}
  .intro{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px}
  .intro h1{font-size:28px;margin:0}
  .meta{font-weight:700;font-size:14px}
  .rules{border:2px solid;border-radius:18px;padding:6px 14px;text-align:left;font-size:14px;line-height:1.5}
  .rules p{margin:8px 0}
  .last{font-size:13px;font-weight:700}
  .text{flex:1}
  .text h2{font-size:24px;margin:14px 0 4px}
  .text p{font-size:18px;line-height:1.75;margin:12px 0}
  .dock{position:sticky;bottom:0;padding-top:10px}
  .btn{width:100%;height:56px;border:none;border-radius:16px;font-weight:800;font-size:17px}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
  .ok{background:#27AE60;color:#FFFFFF;box-shadow:0 5px 0 #1C8048}
  .speed{display:grid;grid-template-columns:repeat(3,1fr);border:2px solid;border-radius:18px;padding:12px;margin-top:14px;text-align:center}
  .speed div{display:flex;flex-direction:column}
  .speed b{font-size:24px;line-height:1.1}
  .speed span{font-size:12px;font-weight:700}
  .qtype{margin-top:18px;font-size:12px;font-weight:800;letter-spacing:.08em}
  .qtext{font-size:19px;font-weight:800;margin:4px 0 12px;line-height:1.35}
  .opts{display:flex;flex-direction:column;gap:10px}
  .opt{border:2px solid;border-radius:16px;padding:13px 14px;font-weight:700;font-size:15px;text-align:left;line-height:1.35}
  .opt:disabled{cursor:default}
</style>
