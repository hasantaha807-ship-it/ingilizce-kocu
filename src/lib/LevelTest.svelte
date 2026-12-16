<script>
  import { bolumler, beceriPuani, seviyeAdi, SINAV } from './data/seviye.js'
  import { finishLevelTest, today } from './game.svelte.js'
  import { speak, stopSpeaking } from './speak.js'
  import { shuffle } from './sentences.js'
  import Fox from './Fox.svelte'

  let { t, onExit } = $props()

  const TOTAL = bolumler.reduce((a, b) => a + b.sorular.length, 0)
  // şıkları baştan karıştır
  const opts = bolumler.map(b => b.sorular.map(s => shuffle(s.o.map((x, k) => ({ label: x, ok: k === 0 })))))

  let phase = $state('intro')     // 'intro' | 'section' | 'q' | 'result'
  let si = $state(0)
  let qi = $state(0)
  let answers = $state(bolumler.map(b => b.sorular.map(() => null)))
  let plays = $state(0)
  let result = $state(null)
  const started = Date.now()

  let sec = $derived(bolumler[si])
  let q = $derived(sec.sorular[qi])
  let done = $derived(bolumler.slice(0, si).reduce((a, b) => a + b.sorular.length, 0) + qi)

  function begin() { phase = 'section' }
  function startSection() { qi = 0; plays = 0; phase = 'q' }

  function choose(v) {
    answers[si][qi] = v
    stopSpeaking()
    if (qi + 1 < sec.sorular.length) { qi++; plays = 0; return }
    if (si + 1 < bolumler.length) { si++; phase = 'section'; return }
    finish()
  }
  function play() {
    if (plays >= 2) return
    plays++
    speak(q.ses, 0.95)
  }
  function finish() {
    const skills = {}
    bolumler.forEach((b, i) => { skills[b.id] = Math.round(beceriPuani(b, answers[i]) * 100) / 100 })
    const r = finishLevelTest(skills)
    const vals = Object.values(skills)
    const overall = vals.reduce((a, b) => a + b, 0) / vals.length
    const weakest = bolumler.map(b => b.id).sort((a, b) => skills[a] - skills[b])[0]
    result = { skills, overall, weakest, ...r, minutes: Math.max(1, Math.round((Date.now() - started) / 60000)) }
    phase = 'result'
  }
  function quit() { stopSpeaking(); onExit() }

  const ADVICE = {
    vocab: 'Kelime en zayıf halkan. Durakları ve "Tekrar zamanı"nı aksatma, Günün Bulmacası\'nı her gün çöz, hikâyelerdeki bilmediğin kelimeleri desteye ekle.',
    grammar: 'Dilbilgisi en zayıf halkan. Hata Avı\'nı her gün bir tur oyna; takıldığın kalıplar birkaç gün sonra tekrar gelir.',
    reading: 'Okuma en zayıf halkan. Okuma Sprinti\'ni haftada birkaç kez yap; Şehir merkezi hikâyeleri B1–B2 seviyesinde.',
    listening: 'Dinleme en zayıf halkan. Dinle ve diz\'de hızı 1.15x\'e çıkarmayı hedefle, hikâyeleri önce metne bakmadan dinle.',
  }
  let daysLeft = $derived(Math.max(0, Math.round((SINAV - today()) / 86400000)))
</script>

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={quit} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="track" style:background={t.border}><div style:width="{(phase === 'result' ? 1 : done / TOTAL) * 100}%"></div></div>
    <div class="cnt" style:color={t.muted}>{phase === 'result' ? TOTAL : done}/{TOTAL}</div>
  </header>

  {#if phase === 'intro'}
    <div class="center">
      <Fox size={92} />
      <h1 class="display">Seviye testi</h1>
      <p style:color={t.muted}>4 bölüm, {TOTAL} soru, yaklaşık 15 dakika. Sorular A2'den C1'e doğru zorlaşır; her beceri için ayrı seviye çıkar.</p>
      <div class="secs">
        {#each bolumler as b}<span class="chip" style:background={t.surface} style:border-color={t.border}>{b.ikon} {b.ad} · {b.sorular.length}</span>{/each}
      </div>
      <p class="small" style:color={t.muted}>Sözlüğe bakma, tahminle doldurma. Bilmediğinde "Bilmiyorum" de: sonuç ne kadar dürüstse çalışma planın o kadar isabetli olur. Yarıda çıkarsan test kaydedilmez.</p>
      <button class="btn main" onclick={begin}>Başla</button>
    </div>
  {:else if phase === 'section'}
    <div class="center">
      <div class="big">{sec.ikon}</div>
      <div class="k" style:color={t.accentText}>BÖLÜM {si + 1}/{bolumler.length}</div>
      <h1 class="display">{sec.ad}</h1>
      <p style:color={t.muted}>{sec.acik}</p>
      <button class="btn main" onclick={startSection}>Devam</button>
    </div>
  {:else if phase === 'q'}
    <div class="k top" style:color={t.accentText}>{sec.ikon} {sec.ad.toUpperCase()} · {qi + 1}/{sec.sorular.length}</div>
    {#key `${si}-${qi}`}
      <div class="qwrap">
        {#if sec.id === 'reading'}
          <div class="passage" style:background={t.surface} style:border-color={t.border}>{sec.metinler[q.metin]}</div>
          <div class="qq">{q.q}</div>
        {:else if sec.id === 'listening'}
          <div class="qq">{q.q}</div>
          <div class="lrow">
            <button class="listen" disabled={plays >= 2} onclick={play} aria-label="Dinle">🔊</button>
            <span style:color={t.muted}>{plays === 0 ? 'Dinlemek için dokun' : plays === 1 ? 'Bir kez daha dinleyebilirsin' : 'Dinleme hakkın bitti'}</span>
          </div>
        {:else if sec.id === 'vocab'}
          <div class="word display">{q.q}</div>
          <div class="sub" style:color={t.muted}>Türkçesi hangisi?</div>
        {:else}
          <div class="qq gram">{q.q.split('___')[0]}<b class="blank" style:border-color={t.accentText}>&nbsp;&nbsp;&nbsp;&nbsp;</b>{q.q.split('___')[1]}</div>
        {/if}
        <div class="opts">
          {#each opts[si][qi] as op}
            <button class="opt" style:background={t.surface} style:border-color={t.border} style:color={t.ink}
              disabled={sec.id === 'listening' && plays === 0} onclick={() => choose(op.ok)}>{op.label}</button>
          {/each}
          {#if sec.bilmiyorum}
            <button class="opt idk" style:border-color={t.border} style:color={t.muted} onclick={() => choose(false)}>Bilmiyorum</button>
          {/if}
        </div>
      </div>
    {/key}
  {:else}
    {@const r = result}
    <div class="res">
      <div class="rtop">
        <Fox size={64} />
        <div>
          <div class="k" style:color={t.accentText}>TAHMİNİ GENEL SEVİYE</div>
          <div class="lvl display">{seviyeAdi(r.overall)}</div>
          <div class="sub" style:color={t.muted}>{r.minutes} dk · +{r.xp} XP · +{r.gold} altın</div>
        </div>
      </div>
      <div class="bars" style:background={t.surface} style:border-color={t.border}>
        {#each bolumler as b}
          {@const p = r.skills[b.id]}
          {@const prev = r.prev?.skills?.[b.id]}
          <div class="bar">
            <span class="bn">{b.ikon} {b.ad}</span>
            <div class="bt" style:background={t.tile}><div style:width="{Math.max(4, (p / 4) * 100)}%" style:background={b.id === r.weakest ? '#F2994A' : '#27AE60'}></div></div>
            <span class="bl">{seviyeAdi(p)}</span>
            {#if prev !== undefined}<span class="dl" style:color={p - prev >= 0 ? t.ok : t.no}>{p - prev >= 0 ? '▲' : '▼'}{Math.abs(p - prev).toFixed(1)}</span>{/if}
          </div>
        {/each}
        <div class="scale" style:color={t.muted}><span>A1</span><span>A2</span><span>B1</span><span>B2</span><span>C1</span></div>
      </div>
      <div class="advice" style:background={t.surface} style:border-color="#F2994A">
        <b>Öneri</b>
        <span>{ADVICE[r.weakest]}</span>
      </div>
      <div class="exam" style:color={t.muted}>Sınava <b style:color={t.ink}>{daysLeft} gün</b> var. Testi ayda bir tekrar çöz; ilerlemeni burada karşılaştırırım.</div>
      <div class="note" style:color={t.muted}>Bu, uygulamanın kaba bir tahminidir; resmî bir sınav sonucunun yerine geçmez.</div>
      <button class="btn main" onclick={onExit}>Tamam</button>
    </div>
  {/if}
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(14px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));overflow-y:auto}
  header{display:flex;align-items:center;gap:12px}
  .x{background:none;border:none;padding:6px;display:flex}
  .track{flex:1;height:10px;border-radius:999px;overflow:hidden}
  .track div{height:100%;background:#2F80ED;border-radius:999px;transition:width .3s}
  .cnt{font-weight:800;font-size:13px;min-width:40px;text-align:right}
  .center{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px}
  .center h1{font-size:30px;margin:0}
  .center p{margin:0;font-size:15px;line-height:1.5}
  .small{font-size:13px!important}
  .big{font-size:54px}
  .secs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
  .chip{border:2px solid;border-radius:999px;padding:5px 10px;font-weight:800;font-size:13px}
  .k{font-size:12px;font-weight:800;letter-spacing:.08em}
  .k.top{margin-top:14px}
  .qwrap{display:flex;flex-direction:column;gap:12px;margin-top:10px;animation:pop .2s ease-out}
  .passage{border:2px solid;border-radius:16px;padding:12px 14px;font-size:15px;line-height:1.55;font-weight:600}
  .qq{font-size:18px;font-weight:800;line-height:1.35}
  .gram{font-size:20px;margin:14px 0}
  .blank{border-bottom:3px solid;display:inline-block;min-width:60px}
  .word{font-size:38px;font-weight:800;text-align:center;margin-top:24px}
  .sub{font-size:14px;font-weight:700;text-align:center}
  .lrow{display:flex;align-items:center;gap:12px;font-weight:700;font-size:14px}
  .listen{width:64px;height:64px;border-radius:50%;border:none;background:#FF7A45;font-size:26px;box-shadow:0 4px 0 #D9541A;flex-shrink:0}
  .listen:disabled{opacity:.4}
  .opts{display:flex;flex-direction:column;gap:8px}
  .opt{border:2px solid;border-radius:14px;padding:13px 14px;font-weight:800;font-size:15px;text-align:left;line-height:1.3}
  .opt:disabled{opacity:.45}
  .idk{background:none;text-align:center;font-weight:700}
  .btn{width:100%;height:56px;border:none;border-radius:16px;font-weight:800;font-size:17px;margin-top:8px;flex-shrink:0}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
  .res{display:flex;flex-direction:column;gap:12px;margin-top:14px}
  .rtop{display:flex;align-items:center;gap:14px}
  .lvl{font-size:48px;font-weight:800;line-height:1}
  .bars{border:2px solid;border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}
  .bar{display:grid;grid-template-columns:104px 1fr 30px 40px;align-items:center;gap:8px;font-weight:800;font-size:14px}
  .bt{height:12px;border-radius:999px;overflow:hidden}
  .bt div{height:100%;border-radius:999px}
  .bl{text-align:right}
  .dl{font-size:12px}
  .scale{display:flex;justify-content:space-between;margin-left:112px;margin-right:78px;font-size:11px;font-weight:800}
  .advice{border:2px solid;border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;font-size:14px;line-height:1.45}
  .exam{font-size:14px;line-height:1.45}
  .note{font-size:12px}
</style>
