<script>
  import { allWords, allStops } from './data/regions.js'
  import { game, save, setDark, exportJson, importJson, resetAll, activeRegionIndex } from './game.svelte.js'
  import { regions } from './data/regions.js'
  import Fox from './Fox.svelte'

  let { t } = $props()
  let msg = $state('')
  let fileEl

  const all = allWords
  let learned = $derived(all.filter(w => game.cards[w.w]).length)
  let goldWords = $derived(all.filter(w => (game.cards[w.w]?.box ?? 0) >= 5).length)
  let stories = $derived(Object.keys(game.storiesRead).length)
  let weekMin = $derived(Math.round(game.week.seconds / 60))
  let level = $derived(Math.floor(game.xp / 200) + 1)
  let levelPct = $derived((game.xp % 200) / 2)

  const GOALS = [30, 60, 90, 120, 150]
  function setGoal(g) { game.weekGoalMin = g; save() }

  function doExport() {
    const blob = new Blob([exportJson()], { type: 'application/json' })
    const a = document.createElement('a')
    const d = new Date()
    a.href = URL.createObjectURL(blob)
    a.download = `ingilizce-kocu-yedek-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    msg = 'Yedek dosyası indirildi.'
  }
  async function doImport(e) {
    const input = e.currentTarget
    const f = input.files?.[0]
    if (!f) return
    try {
      importJson(await f.text())
      msg = 'İlerleme yüklendi.'
    } catch (err) {
      msg = err.message || 'Dosya okunamadı.'
    }
    input.value = ''
  }
  function doReset() {
    if (confirm('Tüm ilerleme silinecek (kelimeler, duraklar, altın). Emin misin?')) {
      resetAll()
      msg = 'Her şey sıfırlandı.'
    }
  }
</script>

<div class="wrap" style:color={t.ink}>
  <div class="hero" style:background={t.card}>
    <div class="avatar"><Fox size={70} /></div>
    <div class="who">
      <div class="lvl">SEVİYE {level}</div>
      <div class="display name">{regions[activeRegionIndex()].name} gezgini</div>
      <div class="xpbar"><div style:width="{levelPct}%"></div></div>
      <div class="xptxt">{game.xp % 200}/200 XP · toplam {game.xp} XP</div>
    </div>
  </div>

  <div class="stats">
    <div class="st" style:background={t.surface} style:border-color={t.border}><b>{game.streak}</b><span style:color={t.muted}>gün seri</span></div>
    <div class="st" style:background={t.surface} style:border-color={t.border}><b>{game.gold}</b><span style:color={t.muted}>altın</span></div>
    <div class="st" style:background={t.surface} style:border-color={t.border}><b>{learned}</b><span style:color={t.muted}>kelime</span></div>
    <div class="st" style:background={t.surface} style:border-color={t.border}><b>{goldWords}</b><span style:color={t.muted}>altın kelime</span></div>
    <div class="st" style:background={t.surface} style:border-color={t.border}><b>{game.doneStops.length}/{allStops.length}</b><span style:color={t.muted}>durak</span></div>
    <div class="st" style:background={t.surface} style:border-color={t.border}><b>{stories}</b><span style:color={t.muted}>hikâye</span></div>
  </div>

  <section style:background={t.surface} style:border-color={t.border}>
    <div class="sh">Haftalık hedef</div>
    <div class="sd" style:color={t.muted}>Bu hafta {weekMin} dk çalıştın.</div>
    <div class="goals">
      {#each GOALS as g}
        <button class="g" style:background={game.weekGoalMin === g ? '#2F80ED' : t.bg} style:color={game.weekGoalMin === g ? '#FFFFFF' : t.ink} style:border-color={game.weekGoalMin === g ? '#2F80ED' : t.border} onclick={() => setGoal(g)}>{g} dk</button>
      {/each}
    </div>
  </section>

  <section style:background={t.surface} style:border-color={t.border}>
    <div class="line">
      <div><div class="sh">Karanlık mod</div><div class="sd" style:color={t.muted}>Gece gözünü yormaz.</div></div>
      <button class="switch" class:on={game.dark} style:background={game.dark ? '#27AE60' : t.tile} role="switch" aria-checked={game.dark} aria-label="Karanlık mod" onclick={() => setDark(!game.dark)}><span></span></button>
    </div>
  </section>

  <section style:background={t.surface} style:border-color={t.border}>
    <div class="sh">İlerlemeyi taşı</div>
    <div class="sd" style:color={t.muted}>İlerleme her cihazda ayrı tutulur. Telefondaki ilerlemeyi bilgisayara geçirmek için telefonda “Yedek al”, bilgisayarda o dosyayla “Yedeği yükle”.</div>
    <div class="btns">
      <button class="b primary" onclick={doExport}>Yedek al</button>
      <button class="b" style:background={t.bg} style:border-color={t.border} onclick={() => fileEl.click()}>Yedeği yükle</button>
      <input bind:this={fileEl} type="file" accept="application/json,.json" hidden onchange={doImport} />
    </div>
    {#if msg}<div class="msg" style:color={t.ok}>{msg}</div>{/if}
  </section>

  <button class="reset" style:color={t.no} onclick={doReset}>Tüm ilerlemeyi sıfırla</button>
</div>

<style>
  .wrap{flex:1;min-height:0;overflow-y:auto;padding:max(18px, env(safe-area-inset-top)) 18px 18px}
  .hero{display:flex;align-items:center;gap:14px;border-radius:22px;padding:16px;color:#FFF8EF}
  .avatar{width:84px;height:84px;border-radius:24px;background:#3A2420;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .who{flex:1}
  .lvl{font-size:12px;font-weight:800;letter-spacing:.08em;color:#FFB08F}
  .name{font-size:24px;font-weight:800;line-height:1.1}
  .xpbar{height:10px;background:#4A5070;border-radius:999px;overflow:hidden;margin:8px 0 4px}
  .xpbar div{height:100%;background:#F2C94C;border-radius:999px}
  .xptxt{font-size:12px;color:#C9CBD6}
  .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0}
  .st{border:2px solid;border-radius:16px;padding:10px 6px;display:flex;flex-direction:column;align-items:center}
  .st b{font-family:'Baloo 2',sans-serif;font-size:22px;line-height:1.1}
  .st span{font-size:12px;font-weight:700}
  section{border:2px solid;border-radius:18px;padding:14px;margin-bottom:10px}
  .sh{font-weight:800;font-size:15px}
  .sd{font-size:13px;margin-top:2px}
  .goals{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
  .g{border:2px solid;border-radius:12px;padding:7px 11px;font-weight:800;font-size:13px}
  .line{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .switch{width:54px;height:32px;border-radius:999px;border:none;position:relative;flex-shrink:0;transition:background .2s}
  .switch span{position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:#FFFFFF;transition:transform .2s}
  .switch.on span{transform:translateX(22px)}
  .btns{display:flex;gap:8px;margin-top:10px}
  .b{flex:1;height:46px;border:2px solid transparent;border-radius:14px;font-weight:800;font-size:14px}
  .primary{background:#FF7A45;color:#14182B}
  .msg{font-size:13px;font-weight:700;margin-top:8px}
  .reset{display:block;margin:8px auto 0;background:none;border:none;font-weight:800;font-size:14px;padding:10px}
</style>
