<script>
  import { untrack } from 'svelte'
  import { speak, stopSpeaking } from './speak.js'
  import { words, tileText, shuffle } from './sentences.js'
  import Fox from './Fox.svelte'

  // pool: cümle havuzu (düz metin), mode: 'order' | 'shadow' | null (seçtir)
  let { t, pool, title, mode: startMode = null, onExit, onDone } = $props()

  const started = Date.now()
  const RATES = [0.9, 1.0, 1.15, 1.3]
  let mode = $state(startMode)
  let list = $state([])
  let i = $state(0)
  let correct = $state(0)

  function begin(m) {
    mode = m
    list = shuffle(pool).slice(0, m === 'shadow' ? 6 : 8)
    i = 0; correct = 0
    m === 'order' ? setupOrder() : setupShadow()
  }
  $effect(() => { if (startMode) untrack(() => begin(startMode)) })

  let sentence = $derived(list[i] ?? '')
  let total = $derived(list.length)

  function finish() {
    stopSpeaking()
    stopRec()
    onDone({ seconds: Math.round((Date.now() - started) / 1000), correct, total, mode })
  }
  function next() {
    if (i + 1 >= total) return finish()
    i++
    mode === 'order' ? setupOrder() : setupShadow()
  }

  // ================= DİNLE VE DİZ =================
  let level = $state(0)
  let streak = 0
  let bank = $state([])        // [{ id, text, used }]
  let answer = $state([])      // bank id'leri
  let status = $state('ask')   // 'ask' | 'ok' | 'no'
  let attempts = 0
  let rate = $derived(RATES[level])

  function setupOrder() {
    const target = words(sentence).map(tileText)
    const inSent = new Set(target.map(w => w.toLowerCase()))
    const others = shuffle(pool.filter(p => p !== sentence).flatMap(words).map(tileText))
      .filter(w => w.length > 2 && !inSent.has(w.toLowerCase()))
    const extra = [...new Set(others)].slice(0, 2)
    bank = shuffle([...target, ...extra]).map((text, id) => ({ id, text, used: false }))
    answer = []
    status = 'ask'
    attempts = 0
    setTimeout(() => speak(sentence, rate), 250)
  }
  function pick(b) {
    if (status !== 'ask' || b.used) return
    b.used = true
    answer = [...answer, b.id]
  }
  function unpick(id) {
    if (status !== 'ask') return
    bank.find(b => b.id === id).used = false
    answer = answer.filter(x => x !== id)
  }
  let target = $derived(words(sentence).map(tileText))
  let answerTexts = $derived(answer.map(id => bank.find(b => b.id === id)?.text ?? ''))
  function check() {
    const okNow = answerTexts.length === target.length && answerTexts.every((w, k) => w.toLowerCase() === target[k].toLowerCase())
    attempts++
    if (okNow) {
      status = 'ok'
      if (attempts === 1) {
        correct++
        streak++
        if (streak >= 2 && level < RATES.length - 1) { level++; streak = 0 }
      }
    } else {
      status = 'no'
      streak = 0
    }
  }
  function retry() {
    for (const b of bank) b.used = false
    answer = []
    status = 'ask'
    speak(sentence, rate)
  }

  // ================= GÖLGE OKUMA =================
  let recState = $state('idle')   // 'idle' | 'rec' | 'have'
  let recUrl = $state('')
  let recErr = $state('')
  let recorder = null
  let chunks = []
  let stream = null
  let audioEl

  function setupShadow() {
    stopRec()
    if (recUrl) URL.revokeObjectURL(recUrl)
    recUrl = ''
    recState = 'idle'
    recErr = ''
    setTimeout(() => speak(sentence, 0.9), 250)
  }
  async function startRec() {
    recErr = ''
    try {
      stopSpeaking()
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      recorder = new MediaRecorder(stream)
      chunks = []
      recorder.ondataavailable = e => chunks.push(e.data)
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' })
        if (recUrl) URL.revokeObjectURL(recUrl)
        recUrl = URL.createObjectURL(blob)
        recState = 'have'
        stream?.getTracks().forEach(tr => tr.stop())
        stream = null
      }
      recorder.start()
      recState = 'rec'
    } catch (e) {
      recErr = 'Mikrofona erişilemedi. Tarayıcı ayarlarından bu uygulamaya mikrofon izni ver.'
    }
  }
  function stopRec() {
    if (recorder && recorder.state === 'recording') recorder.stop()
    else { stream?.getTracks().forEach(tr => tr.stop()); stream = null }
  }
  function compare() {
    speak(sentence, 0.9, () => { audioEl?.play().catch(() => {}) })
  }
  function shadowNext(good) {
    if (good) correct++
    next()
  }
  $effect(() => () => { stopSpeaking(); stopRec() })

  function onKey(e) {
    if (mode !== 'order' || e.key !== 'Enter') return
    e.preventDefault()
    if (status === 'ask' && answer.length) check()
    else if (status === 'ok') next()
    else if (status === 'no') retry()
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={() => { stopSpeaking(); stopRec(); onExit() }} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="track" style:background={t.border}><div class="fill" style:width="{total ? (i / total) * 100 : 0}%"></div></div>
    <div class="cnt" style:color={t.accentText}>{mode === 'order' ? `${rate}x` : total ? `${i + 1}/${total}` : ''}</div>
  </header>

  {#if !mode}
    <div class="kicker" style:color={t.accentText}>DİNLE VE YAKALA · {title}</div>
    <div class="hint display">Hangi modu oynayalım?</div>
    <button class="modecard" style:background={t.surface} style:border-color={t.border} onclick={() => begin('order')}>
      <span class="mi">🎧</span>
      <span><b>Dinle ve diz</b><small style:color={t.muted}>Cümleyi dinle, kelime kartlarını duyduğun sırayla diz. İyi gittikçe hız artar.</small></span>
    </button>
    <button class="modecard" style:background={t.surface} style:border-color={t.border} onclick={() => begin('shadow')}>
      <span class="mi">🎙️</span>
      <span><b>Gölge okuma</b><small style:color={t.muted}>Dinle, aynı vurguyla tekrar et ve kendini kaydet. Sonra ikisini art arda dinle.</small></span>
    </button>
  {:else if mode === 'order'}
    <div class="kicker" style:color={t.accentText}>DİNLE VE DİZ · {title}</div>
    <div class="hint display">{status === 'ok' ? 'Kulakların keskin! 👂' : status === 'no' ? 'Sıralama tutmadı' : 'Duyduğun sırayla diz'}</div>

    <div class="play">
      <button class="big" onclick={() => speak(sentence, rate)} aria-label="Cümleyi dinle">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#14182B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>
      </button>
      <button class="slow" style:background={t.pillC} style:color={t.ink} onclick={() => speak(sentence, 0.65)}>🐢 Yavaş</button>
    </div>

    <div class="answer" style:border-color={status === 'ok' ? t.ok : status === 'no' ? t.no : t.border} style:background={t.surface}>
      {#if !answer.length}<span class="ph" style:color={t.muted}>Kartlara dokunarak cümleyi kur</span>{/if}
      {#each answer as id, k (id)}
        {@const txt = bank.find(b => b.id === id)?.text}
        <button class="tile in" style:background={status === 'no' && target[k]?.toLowerCase() !== txt?.toLowerCase() ? t.noBg : t.bg}
          style:border-color={status === 'ok' ? t.ok : status === 'no' && target[k]?.toLowerCase() !== txt?.toLowerCase() ? t.no : t.border}
          style:color={t.ink} onclick={() => unpick(id)}>{txt}</button>
      {/each}
    </div>

    {#if status === 'no'}
      <div class="truth" style:background={t.noBg} style:color={t.ink}>Doğrusu: <b>{sentence}</b></div>
    {:else if status === 'ok'}
      <div class="truth" style:background={t.okBg} style:color={t.ink}>{sentence}</div>
    {/if}

    <div class="bank">
      {#each bank as b (b.id)}
        <button class="tile" class:used={b.used} style:background={t.surface} style:border-color={t.border} style:color={t.ink}
          disabled={b.used || status !== 'ask'} onclick={() => pick(b)}>{b.text}</button>
      {/each}
    </div>

    <div class="actions">
      {#if status === 'ask'}
        <button class="btn main" disabled={!answer.length} onclick={check}>Kontrol et</button>
      {:else if status === 'ok'}
        <button class="btn ok" onclick={next}>{i + 1 >= total ? 'Bitir' : 'Devam'}</button>
      {:else}
        <div class="two">
          <button class="btn ghost" style:background={t.surface} style:color={t.ink} onclick={retry}>Tekrar dene</button>
          <button class="btn main" onclick={next}>{i + 1 >= total ? 'Bitir' : 'Geç'}</button>
        </div>
      {/if}
    </div>
  {:else}
    <div class="kicker" style:color={t.accentText}>GÖLGE OKUMA · {title}</div>
    <div class="hint display">Dinle, sonra aynı şekilde söyle</div>
    <div class="card" style:background={t.surface} style:border-color={t.border}>
      <p class="stext">{sentence}</p>
      <div class="srow">
        <button class="chip" style:background={t.pillC} style:color={t.ink} onclick={() => speak(sentence, 0.9)}>🔊 Dinle</button>
        <button class="chip" style:background={t.pillC} style:color={t.ink} onclick={() => speak(sentence, 0.65)}>🐢 Yavaş</button>
      </div>
    </div>

    <div class="recwrap">
      {#if recState === 'rec'}
        <button class="rec on" onclick={stopRec} aria-label="Kaydı durdur"><span class="dot"></span></button>
        <div class="rlabel" style:color={t.no}>Kaydediliyor… bitince dokun</div>
      {:else}
        <button class="rec" onclick={startRec} aria-label="Kaydet">🎙️</button>
        <div class="rlabel" style:color={t.muted}>{recState === 'have' ? 'Yeniden kaydetmek için dokun' : 'Kaydetmek için dokun'}</div>
      {/if}
      {#if recErr}<div class="err" style:color={t.no}>{recErr}</div>{/if}
    </div>

    {#if recState === 'have'}
      <audio bind:this={audioEl} src={recUrl}></audio>
      <button class="cmp" style:background={t.surface} style:border-color={t.border} style:color={t.ink} onclick={compare}>▶️ Karşılaştır: önce orijinal, sonra sen</button>
      <div class="foxrow"><Fox size={40} /><span style:color={t.muted}>Vurgu ve ritim benziyor mu? Dürüstçe karar ver.</span></div>
      <div class="two">
        <button class="btn ghost" style:background={t.surface} style:color={t.ink} onclick={() => shadowNext(false)}>Zorlandım</button>
        <button class="btn ok" onclick={() => shadowNext(true)}>Benziyor 👍</button>
      </div>
    {/if}
  {/if}
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(14px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom));overflow-y:auto}
  header{display:flex;align-items:center;gap:12px}
  .x{background:none;border:none;padding:6px;display:flex}
  .track{flex:1;height:12px;border-radius:999px;overflow:hidden}
  .fill{height:100%;background:#27AE60;border-radius:999px;transition:width .35s ease}
  .cnt{font-weight:800;font-size:13px;min-width:38px;text-align:right}
  .kicker{margin-top:18px;font-size:12px;font-weight:800;letter-spacing:.08em}
  .hint{font-size:22px;font-weight:800;margin-top:2px}
  .modecard{display:flex;gap:14px;align-items:center;text-align:left;border:2px solid;border-radius:20px;padding:16px;margin-top:14px}
  .modecard b{display:block;font-size:17px}
  .modecard small{font-size:13px;line-height:1.4}
  .mi{font-size:34px}
  .play{display:flex;align-items:center;justify-content:center;gap:14px;margin:18px 0 14px}
  .big{width:76px;height:76px;border-radius:50%;border:none;background:#FF7A45;box-shadow:0 6px 0 #D9541A;display:flex;align-items:center;justify-content:center}
  .big:active{transform:translateY(4px)}
  .slow{border:none;border-radius:999px;padding:10px 16px;font-weight:800}
  .answer{min-height:64px;border:2px dashed;border-radius:18px;padding:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .ph{font-size:14px;font-weight:700}
  .truth{margin-top:10px;border-radius:14px;padding:10px 12px;font-size:15px;line-height:1.5;animation:pop .3s ease-out}
  .bank{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;justify-content:center}
  .tile{border:2px solid;border-radius:12px;padding:9px 12px;font-weight:800;font-size:16px;box-shadow:0 3px 0 rgba(0,0,0,.15);animation:pop .2s ease-out}
  .tile.used{opacity:.25;box-shadow:none}
  .tile:disabled{cursor:default}
  .actions{margin-top:auto;padding-top:14px}
  .two{display:flex;gap:10px;margin-top:10px}
  .btn{width:100%;height:56px;border:none;border-radius:16px;font-weight:800;font-size:16px}
  .btn:disabled{opacity:.5}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
  .ok{background:#27AE60;color:#FFFFFF;box-shadow:0 5px 0 #1C8048}
  .ghost{box-shadow:0 5px 0 rgba(0,0,0,.15)}
  .card{margin-top:14px;border:2px solid;border-radius:20px;padding:16px}
  .stext{font-size:20px;font-weight:800;line-height:1.5;margin:0}
  .srow{display:flex;gap:8px;margin-top:12px}
  .chip{border:none;border-radius:999px;padding:8px 14px;font-weight:800;font-size:14px}
  .recwrap{display:flex;flex-direction:column;align-items:center;gap:8px;margin:22px 0 10px}
  .rec{width:84px;height:84px;border-radius:50%;border:none;background:#EB5757;box-shadow:0 6px 0 #B03A3A;font-size:34px;display:flex;align-items:center;justify-content:center}
  .rec.on{animation:pulse 1.2s ease-in-out infinite}
  .rec .dot{width:26px;height:26px;border-radius:6px;background:#FFFFFF}
  @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(235,87,87,.6)}50%{box-shadow:0 0 0 14px rgba(235,87,87,0)}}
  .rlabel{font-weight:800;font-size:13px}
  .err{font-size:13px;font-weight:700;text-align:center}
  .cmp{border:2px solid;border-radius:16px;padding:12px;font-weight:800;font-size:15px}
  .foxrow{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:13px;font-weight:700}
</style>
