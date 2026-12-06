<script>
  import { rate, save } from './game.svelte.js'
  import { findGap } from './gap.js'
  import { speak } from './speak.js'
  import Fox from './Fox.svelte'

  let { t, words, title, onExit, onDone } = $props()

  const started = Date.now()
  const items = words
    .map(w => ({ w, g: findGap(w.ex, w.w) }))
    .filter(x => x.g)
    .sort(() => Math.random() - 0.5)
  const total = items.length

  let queue = $state(items)
  let finished = $state(0)
  let firstTry = $state(0)
  let missed = new Set()

  let input = $state('')
  let revealed = $state(0)       // açılan harf sayısı
  let tries = $state(0)
  let status = $state('ask')     // 'ask' | 'ok' | 'near' | 'no' | 'shown'
  let combo = $state(0)
  let inputEl

  let cur = $derived(queue[0])
  let before = $derived(cur ? cur.w.ex.slice(0, cur.g.start) : '')
  let after = $derived(cur ? cur.w.ex.slice(cur.g.end) : '')
  let answer = $derived(cur ? cur.g.answer : '')
  let slots = $derived(answer.split('').map((c, i) => (c === ' ' ? ' ' : i < revealed ? c : '_')))

  const norm = s => s.replace(/[ıİ]/g, 'i').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim()

  // Telefon klavyesi açılınca ekranı görünen alana sığdır.
  // Dokunmatik cihazda cevap kutusu odaktaysa klavye açık kabul edilir.
  let vh = $state(0)
  let focused = $state(false)
  const touch = window.matchMedia?.('(pointer: coarse)').matches ?? false
  let kb = $derived(touch && focused)
  $effect(() => {
    const vv = window.visualViewport
    const update = () => {
      vh = vv ? vv.height : window.innerHeight
      if (kb) window.scrollTo(0, 0)
    }
    update()
    vv?.addEventListener('resize', update)
    return () => vv?.removeEventListener('resize', update)
  })

  $effect(() => {
    if (cur && status === 'ask') setTimeout(() => inputEl?.focus(), 50)
  })

  function hint() {
    if (status !== 'ask') return
    // boşlukları atlayarak bir harf daha aç
    let r = revealed + 1
    while (answer[r - 1] === ' ') r++
    revealed = Math.min(answer.length, r)
    if (!input.toLowerCase().startsWith(answer.slice(0, revealed).toLowerCase())) input = answer.slice(0, revealed)
    inputEl?.focus()
  }

  function check() {
    if (!cur || status !== 'ask' || !input.trim()) return
    const guess = norm(input)
    if (guess === norm(answer)) {
      status = 'ok'
      const clean = tries === 0 && revealed === 0 && !missed.has(cur.w.w)
      if (clean) firstTry++
      rate(cur.w.w, clean ? 2 : 1)
      combo = clean ? combo + 1 : 0
      speak(cur.w.ex, 0.9)
    } else if (guess === norm(cur.w.w)) {
      // kelime doğru ama biçimi yanlış (ör. wait → waited)
      status = 'near'
      tries++
    } else {
      tries++
      combo = 0
      if (tries >= 2) {
        status = 'shown'
        missed.add(cur.w.w)
        rate(cur.w.w, 0)
        speak(cur.w.ex, 0.9)
      } else {
        status = 'no'
      }
    }
    save()
  }

  // Yanlışta klavye kapanmasın: kutu açık kalır, yazmaya başlayınca soru devam eder
  function retry() {
    status = 'ask'
    inputEl?.focus()
    inputEl?.select()
  }
  function typing() {
    if (status === 'no' || status === 'near') status = 'ask'
  }

  function next() {
    const [c, ...rest] = queue
    if (status === 'shown') {
      rest.splice(Math.min(3, rest.length), 0, c)   // biraz sonra tekrar sor
    } else {
      finished++
    }
    queue = rest
    input = ''
    revealed = 0
    tries = 0
    status = 'ask'
    if (queue.length === 0) {
      onDone({ seconds: Math.round((Date.now() - started) / 1000), correct: firstTry, total })
    }
  }

  function onKey(e) {
    if (e.key !== 'Enter') return
    e.preventDefault()
    if (status === 'ask') check()
    else if (status === 'no' || status === 'near') retry()
    else next()
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="screen" class:kb style:background={t.bg} style:color={t.ink} style:height={kb && vh ? `${vh}px` : null}>
  <header>
    <button class="x" onclick={onExit} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="track" style:background={t.border}><div class="fill" style:width="{(finished / total) * 100}%"></div></div>
    <div class="combo" style:color={t.accentText}>{combo >= 2 ? `x${combo} kombo` : `${finished}/${total}`}</div>
  </header>

  <div class="kicker" style:color={t.accentText}>BOŞLUK AVI · {title}</div>
  <div class="hint display">Eksik kelimeyi yaz</div>

  {#if cur}
    <div class="card" style:background={t.surface} style:border-color={t.border}>
      <div class="sentence">
        <button onmousedown={(e) => e.preventDefault()} class="spk" style:background={t.pillC} onclick={() => speak(cur.w.ex, 0.85)} aria-label="Cümleyi dinle">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.ink} stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>
        </button>
        <p>
          {before}<span class="blank" class:filled={status === 'ok' || status === 'shown'} style:border-color={status === 'ok' ? t.ok : status === 'shown' ? t.no : t.accentText} style:color={status === 'ok' ? t.ok : status === 'shown' ? t.no : t.accentText}>{status === 'ok' || status === 'shown' ? answer : slots.join('')}</span>{after}
        </p>
      </div>
      <div class="tr" style:color={t.muted}>{cur.w.exTr}</div>

      <label class="lab" for="gapin" style:color={t.muted}>Cevabın</label>
      <input id="gapin" bind:this={inputEl} bind:value={input} oninput={typing} onfocus={() => (focused = true)} onblur={() => (focused = false)} readonly={status === 'ok' || status === 'shown'}
        name="gap-answer" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" inputmode="text" placeholder="buraya yaz"
        style:background={t.bg} style:color={t.ink} style:border-color={t.border} />

      <div class="tools">
        <button onmousedown={(e) => e.preventDefault()} class="hintbtn" style:border-color={t.border} style:color={t.ink} disabled={status !== 'ask' || revealed >= answer.length} onclick={hint}>İpucu: bir harf aç</button>
        <span class="tag" style:color={t.muted}>{cur.w.pos} · “{cur.w.tr}”</span>
      </div>
    </div>

    <div class="foxrow" class:quiet={kb && status === 'ask'}>
      <Fox size={44} />
      <div class="say" style:background={status === 'ok' ? t.okBg : status === 'no' || status === 'shown' ? t.noBg : t.surface} style:color={status === 'ok' ? t.ok : status === 'no' || status === 'shown' ? t.no : t.ink} style:border-color={t.border}>
        {#if status === 'ask'}
          {revealed ? 'Harfler yerini buluyor…' : tries ? 'Bir kez daha dene!' : 'Bu kelimeyi kartlarda görmüştük.'}
        {:else if status === 'ok'}
          {tries === 0 && revealed === 0 ? 'Tam isabet!' : 'Doğru! Biraz yardım aldık ama olsun.'}
        {:else if status === 'near'}
          Kelime doğru ama cümleye uyan biçimi farklı (zaman/çoğul eki). Tekrar dene.
        {:else if status === 'no'}
          Tam değil. Türkçe cümleye bir daha bak.
        {:else}
          Doğrusu: <b>{answer}</b>. Bunu birazdan tekrar soracağım.
        {/if}
      </div>
    </div>

    <div class="actions">
      {#if status === 'ask'}
        <button onmousedown={(e) => e.preventDefault()} class="btn main" disabled={!input.trim()} onclick={check}>Kontrol et</button>
      {:else if status === 'no' || status === 'near'}
        <button onmousedown={(e) => e.preventDefault()} class="btn main" onclick={retry}>Tekrar dene</button>
      {:else}
        <button onmousedown={(e) => e.preventDefault()} class="btn {status === 'ok' ? 'ok' : 'main'}" onclick={next}>Devam</button>
      {/if}
    </div>
  {/if}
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
  .card{margin-top:14px;border:2px solid;border-radius:22px;padding:16px}
  .sentence{display:flex;gap:10px;align-items:flex-start}
  .spk{width:38px;height:38px;border-radius:12px;border:none;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  p{margin:4px 0 0;font-size:20px;font-weight:800;line-height:1.5}
  .blank{display:inline-block;min-width:60px;border-bottom:3px solid;padding:0 4px;letter-spacing:.12em;font-family:ui-monospace,monospace;font-size:18px}
  .blank.filled{letter-spacing:normal;font-family:inherit;font-size:20px;animation:pop .3s ease-out}
  .tr{font-size:14px;margin:8px 0 14px 48px}
  .lab{display:block;font-size:12px;font-weight:800;margin-bottom:6px}
  input{width:100%;height:52px;border:2px solid;border-radius:14px;padding:0 14px;font:inherit;font-size:18px;font-weight:700;outline:none}
  input:focus{border-color:#FF7A45!important}
  .tools{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px}
  .hintbtn{background:none;border:2px dashed;border-radius:12px;padding:6px 10px;font-weight:800;font-size:13px}
  .hintbtn:disabled{opacity:.45;cursor:default}
  .tag{font-size:12px;font-weight:700;text-align:right}
  .foxrow{display:flex;align-items:center;gap:10px;margin-top:14px}
  .say{flex:1;border:2px solid;border-radius:14px;padding:8px 12px;font-weight:700;font-size:14px}
  .actions{margin-top:auto;padding-top:12px}
  .btn{width:100%;height:56px;border:none;border-radius:16px;font-weight:800;font-size:16px}
  .btn:disabled{opacity:.5;cursor:default}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
  .ok{background:#27AE60;color:#FFFFFF;box-shadow:0 5px 0 #1C8048}

  /* klavye açıkken sıkışık düzen */
  .kb{padding-top:8px;padding-bottom:8px}
  .kb .kicker,.kb .hint,.kb .lab{display:none}
  .kb .card{margin-top:8px;padding:12px}
  .kb p{font-size:18px;line-height:1.4}
  .kb .blank.filled{font-size:18px}
  .kb .tr{margin:4px 0 8px 48px;font-size:13px}
  .kb input{height:46px}
  .kb .tools{margin-top:6px}
  .kb .foxrow{margin-top:8px}
  .kb .foxrow :global(svg){width:32px;height:32px}
  .kb .say{padding:6px 10px;font-size:13px}
  .foxrow.quiet{display:none}
  .kb .actions{padding-top:8px}
  .kb .btn{height:50px}
</style>
