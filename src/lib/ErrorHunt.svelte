<script>
  import { rateError, save } from './game.svelte.js'
  import { speak } from './speak.js'
  import Fox from './Fox.svelte'

  // items: bu oturumun hata cümleleri
  let { t, items, onExit, onDone } = $props()

  const started = Date.now()
  const total = items.length
  let i = $state(0)
  let stage = $state('find')      // 'find' | 'fix' | 'done'
  let tries = $state(0)
  let helped = $state(false)
  let shakeIdx = $state(-1)
  let picked = $state(null)       // seçilen seçenek
  let options = $state([])
  let firstTry = $state(0)

  let item = $derived(items[i])
  let tokens = $derived(item ? item.s.split(' ') : [])
  let inSpan = k => k >= item.span[0] && k < item.span[1]
  let fixed = $derived(item ? [...tokens.slice(0, item.span[0]), item.opts[0], ...tokens.slice(item.span[1])].join(' ') : '')
  let ok = $derived(picked === item?.opts[0])

  function setup() {
    stage = 'find'; tries = 0; helped = false; picked = null; shakeIdx = -1
    options = item.opts.map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(p => p[1])
  }
  $effect(() => { if (item) setup() })

  function tapWord(k) {
    if (stage !== 'find') return
    if (inSpan(k)) { stage = 'fix'; return }
    tries++
    shakeIdx = k
    setTimeout(() => (shakeIdx = -1), 400)
    if (tries >= 2) { helped = true; stage = 'fix' }
  }
  function choose(o) {
    if (stage !== 'fix') return
    picked = o
    stage = 'done'
    const clean = o === item.opts[0] && tries === 0
    if (clean) firstTry++
    rateError(item.id, clean)
    save()
    speak(fixed, 0.95)
  }
  function next() {
    if (i + 1 >= total) {
      onDone({ seconds: Math.round((Date.now() - started) / 1000), correct: firstTry, total })
      return
    }
    i++
  }
  function onKey(e) {
    if (e.key === 'Enter' && stage === 'done') { e.preventDefault(); next() }
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={onExit} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="track" style:background={t.border}><div class="fill" style:width="{((i + (stage === 'done' ? 1 : 0)) / total) * 100}%"></div></div>
    <div class="cnt" style:color={t.accentText}>{i + 1}/{total}</div>
  </header>

  <div class="kicker" style:color={t.accentText}>HATA AVI{stage === 'done' ? ` · ${item.tag}` : ''}</div>
  <div class="hint display">
    {#if stage === 'find'}Cümledeki hatayı bul
    {:else if stage === 'fix'}Doğrusu hangisi?
    {:else if ok && tries === 0}Bug yakalandı! 🐞
    {:else if ok}Düzeltildi
    {:else}Bu sefer olmadı{/if}
  </div>

  <div class="card" style:background={t.surface} style:border-color={t.border}>
    {#if stage !== 'done'}
      <div class="words">
        {#each tokens as w, k}
          <button class="w" class:shake={shakeIdx === k}
            class:mark={stage === 'fix' && inSpan(k)}
            style:border-color={stage === 'fix' && inSpan(k) ? '#EB5757' : t.border}
            style:background={stage === 'fix' && inSpan(k) ? t.noBg : t.bg}
            style:color={stage === 'fix' && inSpan(k) ? t.no : t.ink}
            disabled={stage !== 'find'} onclick={() => tapWord(k)}>{w}</button>
        {/each}
      </div>
      {#if stage === 'find'}
        <div class="sub" style:color={t.muted}>{tries === 1 ? 'Orada değil, bir daha bak.' : 'Hatalı kelimeye dokun.'}</div>
      {:else if helped}
        <div class="sub" style:color={t.muted}>Hata kırmızı işaretli yerde.</div>
      {/if}
    {:else}
      <div class="fixed">
        {#each tokens.slice(0, item.span[0]) as w}{w}{' '}{/each}<span class="good" style:background={t.okBg} style:color={t.ok}>{item.opts[0]}</span>{#each tokens.slice(item.span[1]) as w}{' '}{w}{/each}
      </div>
      <div class="was" style:color={t.muted}>Hatalı hâli: <s>{tokens.slice(item.span[0], item.span[1]).join(' ')}</s>{#if !ok} · Senin seçimin: <s>{picked}</s>{/if}</div>
      <button class="listen" style:background={t.pillC} style:color={t.ink} onclick={() => speak(fixed, 0.95)}>🔊 Doğru cümleyi dinle</button>
    {/if}
  </div>

  {#if stage === 'fix'}
    <div class="opts">
      {#each options as o}
        <button class="opt" style:background={t.surface} style:border-color={t.border} style:color={t.ink} onclick={() => choose(o)}>{o}</button>
      {/each}
    </div>
  {/if}

  {#if stage === 'done'}
    <div class="why" style:background={ok ? t.okBg : t.noBg} style:border-color={ok ? t.ok : t.no}>
      <Fox size={40} />
      <span style:color={t.ink}>{item.why}</span>
    </div>
    <div class="actions"><button class="btn {ok ? 'ok' : 'main'}" onclick={next}>{i + 1 >= total ? 'Bitir' : 'Devam'}</button></div>
  {/if}
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(14px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom));overflow-y:auto}
  header{display:flex;align-items:center;gap:12px}
  .x{background:none;border:none;padding:6px;display:flex}
  .track{flex:1;height:12px;border-radius:999px;overflow:hidden}
  .fill{height:100%;background:#27AE60;border-radius:999px;transition:width .35s ease}
  .cnt{font-weight:800;font-size:13px;min-width:38px;text-align:right}
  .kicker{margin-top:18px;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
  .hint{font-size:22px;font-weight:800;margin-top:2px}
  .card{margin-top:14px;border:2px solid;border-radius:22px;padding:16px}
  .words{display:flex;flex-wrap:wrap;gap:8px}
  .w{border:2px solid;border-radius:12px;padding:8px 11px;font-weight:800;font-size:18px;line-height:1.1}
  .w:disabled{cursor:default}
  .w.shake{animation:shake .35s;border-color:#EB5757!important}
  .w.mark{animation:pop .3s ease-out}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .sub{font-size:13px;font-weight:700;margin-top:12px}
  .fixed{font-size:20px;font-weight:800;line-height:1.6}
  .good{border-radius:8px;padding:1px 6px;animation:pop .35s ease-out}
  .was{font-size:13px;margin-top:8px}
  .listen{margin-top:12px;border:none;border-radius:999px;padding:8px 14px;font-weight:800;font-size:13px}
  .opts{display:flex;flex-direction:column;gap:10px;margin-top:14px}
  .opt{border:2px solid;border-radius:16px;padding:14px;font-weight:800;font-size:17px;text-align:left;box-shadow:0 4px 0 rgba(0,0,0,.12)}
  .opt:active{transform:translateY(3px)}
  .why{display:flex;gap:10px;align-items:center;border:2px solid;border-radius:16px;padding:10px 12px;margin-top:14px;font-weight:700;font-size:14px;line-height:1.4;animation:pop .3s ease-out}
  .actions{margin-top:auto;padding-top:14px}
  .btn{width:100%;height:56px;border:none;border-radius:16px;font-weight:800;font-size:16px}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
  .ok{background:#27AE60;color:#FFFFFF;box-shadow:0 5px 0 #1C8048}
</style>
