<script>
  import { scheduleGrammar } from './review.js'
  import { dersler } from './data/dilbilgisi.js'
  import { speak, stopSpeaking } from './speak.js'
  import { shuffle } from './sentences.js'
  import Fox from './Fox.svelte'

  // stopId: hangi durağın dersi; skipLearn: tekrar için doğrudan alıştırmaya geç
  let { t, stopId, title, onExit, onDone } = $props()

  const d = dersler[stopId]
  const started = Date.now()
  let phase = $state('learn')    // 'learn' | 'practice'
  // her soru: { item, opts }, yanlışlar sona bir kez daha eklenir
  let queue = $state(shuffle(d.items).map(it => ({ it, opts: shuffle(it.o.map((x, k) => ({ label: x, ok: k === 0 }))), retry: false })))
  let qi = $state(0)
  let picked = $state(null)
  let firstTry = $state(0)       // ilk denemede doğru sayısı
  let cur = $derived(queue[qi])

  function answer(k) {
    if (picked !== null) return
    picked = k
    const ok = cur.opts[k].ok
    if (!ok && !cur.retry) scheduleGrammar(stopId, false)
    if (ok && !cur.retry) firstTry++
    if (!ok && !cur.retry) {
      queue.push({ it: cur.it, opts: shuffle(cur.it.o.map((x, j) => ({ label: x, ok: j === 0 }))), retry: true })
    }
    speak(filled(cur.it), 0.95)
  }
  function next() {
    picked = null
    stopSpeaking()
    if (qi + 1 < queue.length) { qi++; return }
    onDone({ stopId, correct: firstTry, total: d.items.length, seconds: Math.round((Date.now() - started) / 1000) })
  }
  // "___ you ever ___ …" + "Have / seen" gibi çok boşluklu sorular
  function filled(it) {
    const fills = it.o[0].split(' / ')
    let k = 0
    const full = it.q.replace(/___/g, () => fills[k++] ?? '')
    return (full.includes('→') ? full.split('→')[1] : full).replace(/["“”]/g, '').trim()
  }
</script>

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={() => { stopSpeaking(); onExit() }} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="track" style:background={t.border}><div style:width="{phase === 'learn' ? 4 : ((qi + (picked !== null ? 1 : 0)) / queue.length) * 100}%"></div></div>
  </header>
  <div class="k" style:color={t.accentText}>DİLBİLGİSİ · {title}</div>

  {#if phase === 'learn'}
    <div class="learn">
      <h1 class="display">{d.title}</h1>
      <div class="short" style:background={t.pillB} style:color={t.ink}>{d.short}</div>
      {#each d.rule as p}<p>{p}</p>{/each}
      <div class="table" style:border-color={t.border}>
        {#each d.table as row}
          <div class="tr" style:border-color={t.border}>
            <span class="tl" style:color={t.muted}>{row[0]}</span>
            <b>{row[1]}</b>
            <button class="tex" style:color={t.ink} onclick={() => speak(row[2], 0.9)}>🔊 {row[2]}</button>
          </div>
        {/each}
      </div>
      <div class="sh" style:color={t.accentText}>ÖRNEKLER</div>
      {#each d.examples as ex}
        <button class="ex" style:background={t.surface} style:border-color={t.border} style:color={t.ink} onclick={() => speak(ex.en, 0.9)}>
          <span>🔊 {ex.en}</span><small style:color={t.muted}>{ex.tr}</small>
        </button>
      {/each}
      <div class="trap" style:background={t.surface} style:border-color="#F2994A">
        <b>⚠️ Türklerin sık yaptığı hata</b>
        <span>{d.trap}</span>
      </div>
      <button class="btn main" onclick={() => (phase = 'practice')}>Alıştırmaya geç · {d.items.length} soru</button>
    </div>
  {:else}
    {@const segs = cur.it.q.split('___')}
    {@const fills = cur.it.o[0].split(' / ')}
    {#key qi}
      <div class="practice">
        {#if cur.retry}<div class="again" style:color={t.accentText}>↻ Bir kez daha</div>{/if}
        <div class="q">
          {#each segs as seg, k}{seg}{#if k < segs.length - 1}<b class="blank" style:border-color={picked !== null ? t.ok : t.accentText} style:color={picked !== null ? t.ok : t.ink}>{picked !== null ? (fills[k] ?? '') : '\u00A0'.repeat(6)}</b>{/if}{/each}
        </div>
        <div class="opts">
          {#each cur.opts as op, k}
            {@const st = picked === null ? '' : op.ok ? 'ok' : picked === k ? 'no' : ''}
            <button class="opt" disabled={picked !== null}
              style:background={st === 'ok' ? t.okBg : st === 'no' ? t.noBg : t.surface}
              style:border-color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.border}
              style:color={st === 'ok' ? t.ok : st === 'no' ? t.no : t.ink}
              onclick={() => answer(k)}>{op.label}</button>
          {/each}
        </div>
        {#if picked !== null}
          <div class="why" style:background={t.surface} style:border-color={cur.opts[picked].ok ? t.ok : t.no}>
            <b style:color={cur.opts[picked].ok ? t.ok : t.no}>{cur.opts[picked].ok ? 'Doğru!' : 'Olmadı.'}</b> {cur.it.why}
          </div>
          <button class="btn main" onclick={next}>{qi + 1 < queue.length ? 'Devam' : 'Bitir'}</button>
        {/if}
      </div>
    {/key}
  {/if}
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(14px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));overflow-y:auto}
  header{display:flex;align-items:center;gap:12px}
  .x{background:none;border:none;padding:6px;display:flex}
  .track{flex:1;height:10px;border-radius:999px;overflow:hidden}
  .track div{height:100%;background:#7C6BD6;border-radius:999px;transition:width .3s}
  .k{margin-top:12px;font-size:12px;font-weight:800;letter-spacing:.08em}
  .learn{display:flex;flex-direction:column;gap:10px;margin-top:6px}
  .learn h1{font-size:25px;margin:0;line-height:1.15}
  .short{align-self:flex-start;border-radius:10px;padding:5px 10px;font-weight:800;font-size:14px}
  .learn p{margin:0;font-size:15px;line-height:1.55}
  .table{border:2px solid;border-radius:14px;overflow:hidden}
  .tr{display:flex;flex-direction:column;gap:2px;padding:9px 12px;border-bottom:1px solid}
  .tr:last-child{border-bottom:none}
  .tl{font-size:12px;font-weight:800}
  .tr b{font-size:14px}
  .tex{background:none;border:none;padding:0;text-align:left;font-size:14px;font-weight:600;font-style:italic}
  .sh{font-size:12px;font-weight:800;letter-spacing:.08em;margin-top:4px}
  .ex{border:2px solid;border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:3px;text-align:left;font-size:15px;font-weight:700}
  .ex small{font-size:13px;font-weight:600}
  .trap{border:2px solid;border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:4px;font-size:14px;line-height:1.5}
  .practice{display:flex;flex-direction:column;gap:12px;margin-top:16px;animation:pop .2s ease-out}
  .again{font-weight:800;font-size:13px}
  .q{font-size:21px;font-weight:800;line-height:1.5}
  .blank{border-bottom:3px solid;padding:0 4px}
  .opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .opt{border:2px solid;border-radius:14px;padding:12px 8px;font-weight:800;font-size:15px;min-height:56px;line-height:1.2}
  .why{border:2px solid;border-radius:14px;padding:10px 12px;font-size:14px;line-height:1.5}
  .btn{width:100%;height:54px;border:none;border-radius:16px;font-weight:800;font-size:17px;margin-top:6px;flex-shrink:0}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
</style>
