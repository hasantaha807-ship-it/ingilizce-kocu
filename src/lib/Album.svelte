<script>
  import { allWords } from './data/regions.js'
  import { game, mastery } from './game.svelte.js'
  import WordSheet from './WordSheet.svelte'

  let { t } = $props()
  let filter = $state('all')
  let sheetWord = $state(null)

  let all = $derived([...allWords, ...game.custom])

  function tier(w) {
    const b = mastery(w.w)
    if (!game.cards[w.w]) return 'none'
    if (b >= 5) return 'gold'
    if (b >= 3) return 'silver'
    return 'bronze'
  }
  function needsReview(w) {
    const c = game.cards[w.w]
    return c && (c.due <= Date.now() || c.box <= 1 || c.wrong > 0 && c.box <= 2)
  }

  // kazanılan çıkartmalar önce, kilitliler sonda
  let shown = $derived(all.filter(w =>
    filter === 'all' ? true : filter === 'review' ? needsReview(w) : tier(w) === 'gold')
    .map((w, i) => ({ w, i, seen: game.cards[w.w] ? 0 : 1 }))
    .sort((a, b) => a.seen - b.seen || a.i - b.i)
    .map(x => x.w))
  let counts = $derived({
    seen: all.filter(w => game.cards[w.w]).length,
    gold: all.filter(w => tier(w) === 'gold').length,
    silver: all.filter(w => tier(w) === 'silver').length,
  })

  const STYLE = {
    gold: { bg: '#F2C94C', fg: '#14182B', ring: '#D69E2E' },
    silver: { bg: '#C9D1E0', fg: '#14182B', ring: '#9AA5BB' },
    bronze: { bg: '#E2A272', fg: '#14182B', ring: '#B7743F' },
  }
</script>

<div class="wrap" style:color={t.ink}>
  <div class="kicker" style:color={t.accentText}>KELİME ALBÜMÜ</div>
  <h1 class="display">{counts.seen}/{all.length} çıkartma</h1>
  <p class="lead" style:color={t.muted}>Kelimeyi tekrar ettikçe çıkartması bronzdan gümüşe, gümüşten altına döner. Altın: {counts.gold} · Gümüş: {counts.silver}</p>

  <div class="filters">
    {#each [['all', 'Hepsi'], ['review', 'Tekrar lazım'], ['gold', 'Altınlar']] as [id, label]}
      <button class="chip" style:background={filter === id ? t.card : t.surface} style:color={filter === id ? '#FFF8EF' : t.ink} style:border-color={filter === id ? t.card : t.border} onclick={() => (filter = id)}>{label}</button>
    {/each}
  </div>

  {#if shown.length === 0}
    <p class="empty" style:color={t.muted}>Bu filtrede henüz kelime yok.</p>
  {/if}
  <div class="grid">
    {#each shown as w (w.w)}
      {@const tr = tier(w)}
      {#if tr === 'none'}
        <div class="stk locked" style:background={t.tile} style:color={t.muted}>
          <span class="q display">?</span>
        </div>
      {:else}
        <button class="stk" style:background={STYLE[tr].bg} style:color={STYLE[tr].fg} style:box-shadow="0 4px 0 {STYLE[tr].ring}" onclick={() => (sheetWord = w)}>
          <span class="w">{w.w}</span>
          <span class="tr">{w.tr}</span>
        </button>
      {/if}
    {/each}
  </div>
</div>
<WordSheet {t} word={sheetWord} onClose={() => (sheetWord = null)} />

<style>
  .wrap{flex:1;min-height:0;overflow-y:auto;padding:max(18px, env(safe-area-inset-top)) 18px 18px}
  .kicker{font-size:12px;font-weight:800;letter-spacing:.08em}
  h1{font-size:30px;font-weight:800;margin:2px 0 6px;line-height:1.1}
  .lead{font-size:14px;margin:0 0 12px}
  .filters{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap}
  .chip{border:2px solid;border-radius:999px;padding:7px 14px;font-weight:800;font-size:13px}
  .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
  .stk{aspect-ratio:1/0.86;border:none;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px;text-align:center;overflow:hidden}
  .stk .w{font-weight:800;font-size:15px;line-height:1.1;word-break:break-word}
  .stk .tr{font-size:11px;font-weight:700;opacity:.8;line-height:1.15}
  .locked .q{font-size:26px;font-weight:800}
  .empty{font-size:14px}
</style>
