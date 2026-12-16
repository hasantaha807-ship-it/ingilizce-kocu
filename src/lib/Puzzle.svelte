<script>
  import { game, today, puzzleToday, puzzleGuess, puzzleHint, inDeck, addCustom } from './game.svelte.js'
  import { gununKelimesi, gunNo, gecerli, puanla } from './data/bulmaca.js'
  import { speak } from './speak.js'
  import Fox from './Fox.svelte'

  let { t, onExit } = $props()

  const ROWS = 6
  const ans = gununKelimesi(today())
  const no = gunNo(today()) + 1
  const p = puzzleToday()

  let input = $state('')
  let msg = $state('')
  let shake = $state(false)
  let revealRow = $state(-1)       // son açılan satır (çevirme animasyonu)
  let reward = $state(null)
  let unknownTry = ''              // sözlükte olmayan kelimeyi ikinci kez Enter = yine de dene
  let added = $state(inDeck(ans.w))
  let msgT

  let rows = $derived(p.guesses.map(g => ({ g, s: puanla(g, ans.w) })))
  // Klavye renkleri: en iyi bilgi kazanır (g > y > x)
  let keyState = $derived.by(() => {
    const k = {}
    const rank = { g: 3, y: 2, x: 1 }
    for (const r of rows) r.g.split('').forEach((ch, i) => {
      if (!k[ch] || rank[r.s[i]] > rank[k[ch]]) k[ch] = r.s[i]
    })
    return k
  })
  const COL = { g: '#27AE60', y: '#E2B93B', x: null }

  function say(text, ms = 1600) {
    msg = text
    clearTimeout(msgT)
    msgT = setTimeout(() => (msg = ''), ms)
  }
  function nope(text) {
    say(text)
    shake = true
    setTimeout(() => (shake = false), 400)
  }

  function press(k) {
    if (p.done) return
    if (k === 'enter') return submit()
    if (k === 'back') { input = input.slice(0, -1); unknownTry = ''; return }
    if (input.length < 5 && /^[a-z]$/.test(k)) input += k
  }
  function submit() {
    if (input.length < 5) return nope('5 harf olmalı')
    if (p.guesses.includes(input)) return nope('Bunu zaten denedin')
    if (!gecerli.has(input) && unknownTry !== input) {
      unknownTry = input
      return nope('Listemde yok. Eminsen tekrar GİR’e bas.')
    }
    unknownTry = ''
    const g = input
    input = ''
    revealRow = p.guesses.length
    const r = puzzleGuess(g, ans.w)
    if (r) {
      setTimeout(() => {
        reward = r
        speak(ans.w, 0.9)
      }, 5 * 180 + 400)
    }
  }
  function hint() {
    puzzleHint()
    say(`İpucu: ${ans.tr}`, 3500)
  }
  function addDeck() {
    if (addCustom({ w: ans.w, tr: ans.tr, pos: '', ex: ans.ex, exTr: ans.exTr })) added = true
  }

  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Enter') press('enter')
    else if (e.key === 'Backspace') press('back')
    else if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toLowerCase())
  }

  // bir sonraki bulmacaya kalan süre
  let now = $state(Date.now())
  $effect(() => {
    const id = setInterval(() => (now = Date.now()), 1000)
    return () => { clearInterval(id); clearTimeout(msgT) }
  })
  let leftTxt = $derived.by(() => {
    const next = today() + 86400000
    const s = Math.max(0, Math.floor((next - now) / 1000))
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60)
    return `${h} sa ${m} dk`
  })

  const KB = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
  let st = $derived(game.puzzleStats)
  let maxDist = $derived(Math.max(1, ...st.dist))
  // daha önce bitmiş bulmacayı açınca sonuç kartını hemen göster
  if (p.done) reward = { won: p.won, n: p.guesses.length, xp: null, gold: null }
</script>

<svelte:window onkeydown={onKey} />

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header>
    <button class="x" onclick={onExit} aria-label="Çık" style:color={t.muted}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="ttl">
      <div class="k" style:color={t.accentText}>GÜNÜN BULMACASI · #{no}</div>
      <div class="sub" style:color={t.muted}>5 harfli kelimeyi 6 denemede bul</div>
    </div>
    {#if !p.done}
      <button class="hint" style:background={p.hint ? t.tile : t.pillB} style:color={t.ink} onclick={hint} aria-label="Türkçe ipucu">💡{p.hint ? '' : ' İpucu'}</button>
    {/if}
  </header>

  <div class="grid" class:shake>
    {#each Array(ROWS) as _, r}
      {@const done = r < rows.length}
      {@const word = done ? rows[r].g : r === rows.length ? input : ''}
      <div class="row">
        {#each Array(5) as _, c}
          {@const s = done ? rows[r].s[c] : null}
          <div class="cell" class:filled={!done && word[c]} class:flip={done && r === revealRow}
            style:animation-delay={done && r === revealRow ? `${c * 180}ms` : '0ms'}
            style:background={s === 'g' ? '#27AE60' : s === 'y' ? '#E2B93B' : s === 'x' ? t.tile : t.surface}
            style:border-color={s ? 'transparent' : word[c] ? t.muted : t.border}
            style:color={s === 'y' ? '#14182B' : s ? '#FFFFFF' : t.ink}>{(word[c] ?? '').toUpperCase()}</div>
        {/each}
      </div>
    {/each}
  </div>

  {#if msg}<div class="msg" style:background={t.card} style:color="#FFF8EF">{msg}</div>{/if}

  {#if reward}
    <div class="card" style:background={t.surface} style:border-color={reward.won ? '#27AE60' : t.border}>
      <div class="head">
        <Fox size={44} />
        <div>
          <div class="res display">{reward.won ? (reward.n === 1 ? 'İnanılmaz, ilk denemede!' : `${reward.n}. denemede buldun!`) : 'Bu sefer olmadı'}</div>
          {#if reward.xp !== null}<div class="rw" style:color={t.accentText}>+{reward.xp} XP{reward.gold ? ` · +${reward.gold} altın` : ''}{p.hint && reward.won ? ' (ipucu kullandın)' : ''}</div>{/if}
        </div>
      </div>
      <div class="wordrow">
        <span class="ans display">{ans.w}</span>
        <button class="spk" style:background={t.pillC} onclick={() => speak(ans.w, 0.9)} aria-label="Dinle">🔊</button>
        <span class="tr" style:color={t.muted}>{ans.tr}</span>
      </div>
      <button class="ex" onclick={() => speak(ans.ex, 0.9)} style:color={t.ink}>“{ans.ex}”<small style:color={t.muted}>{ans.exTr}</small></button>
      <div class="stats">
        <div><b>{st.played}</b><small style:color={t.muted}>oynandı</small></div>
        <div><b>{st.played ? Math.round((st.won / st.played) * 100) : 0}%</b><small style:color={t.muted}>kazanma</small></div>
        <div><b>{st.streak}</b><small style:color={t.muted}>seri</small></div>
        <div><b>{st.best}</b><small style:color={t.muted}>en iyi seri</small></div>
      </div>
      <div class="dist">
        {#each st.dist as d, k}
          <div class="drow"><span>{k + 1}</span><div class="dbar" style:width="{Math.max(8, (d / maxDist) * 100)}%" style:background={reward.won && reward.n === k + 1 ? '#27AE60' : t.tile}>{d}</div></div>
        {/each}
      </div>
      <div class="foot">
        {#if !added}
          <button class="btn2" style:border-color={t.border} style:color={t.ink} onclick={addDeck}>＋ Desteye ekle</button>
        {:else}
          <span class="indeck" style:color={t.ok}>Destende ✓</span>
        {/if}
        <span class="next" style:color={t.muted}>Yeni bulmaca: {leftTxt}</span>
      </div>
      <button class="btn main" onclick={onExit}>Haritaya dön</button>
    </div>
  {:else}
    <div class="kb">
      {#each KB as line, li}
        <div class="krow">
          {#if li === 2}<button class="key wide" style:background={t.card} style:color="#FFF8EF" onclick={() => press('enter')}>GİR</button>{/if}
          {#each line.split('') as ch}
            {@const ks = keyState[ch]}
            <button class="key" onclick={() => press(ch)}
              style:background={ks === 'g' ? '#27AE60' : ks === 'y' ? '#E2B93B' : ks === 'x' ? t.bg : t.tile}
              style:color={ks === 'y' ? '#14182B' : ks === 'g' ? '#FFFFFF' : ks === 'x' ? t.muted : t.ink}
              style:opacity={ks === 'x' ? 0.45 : 1}>{ch.toUpperCase()}</button>
          {/each}
          {#if li === 2}<button class="key wide" style:background={t.tile} style:color={t.ink} onclick={() => press('back')} aria-label="Sil">⌫</button>{/if}
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;padding:max(12px, env(safe-area-inset-top)) 12px max(12px, env(safe-area-inset-bottom));overflow-y:auto;position:relative}
  header{display:flex;align-items:center;gap:8px}
  .x{background:none;border:none;padding:6px;display:flex}
  .ttl{flex:1;min-width:0}
  .k{font-size:12px;font-weight:800;letter-spacing:.08em}
  .sub{font-size:12px;font-weight:700}
  .hint{border:none;border-radius:999px;padding:7px 12px;font-weight:800;font-size:13px}
  .grid{display:flex;flex-direction:column;gap:6px;align-items:center;margin:14px 0 10px}
  .grid.shake{animation:shake .35s}
  .row{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:min(100%,300px)}
  .cell{aspect-ratio:1;border:2px solid;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:28px;font-family:inherit}
  .cell.filled{animation:pop .12s ease-out}
  .cell.flip{animation:flip .5s ease-in-out both}
  @keyframes flip{0%{transform:rotateX(0)}50%{transform:rotateX(90deg)}100%{transform:rotateX(0)}}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  .msg{position:absolute;left:50%;top:70px;transform:translateX(-50%);padding:8px 14px;border-radius:12px;font-weight:800;font-size:14px;z-index:3;max-width:90%;text-align:center;animation:pop .2s ease-out}
  .kb{margin-top:auto;display:flex;flex-direction:column;gap:7px;padding-bottom:4px}
  .krow{display:flex;gap:5px;justify-content:center}
  .key{flex:1;max-width:38px;height:54px;border:none;border-radius:8px;font-weight:800;font-size:16px;padding:0;touch-action:manipulation}
  .key.wide{max-width:58px;flex:1.5;font-size:13px}
  .key:active{transform:translateY(2px)}
  .card{border:2px solid;border-radius:20px;padding:14px;display:flex;flex-direction:column;gap:10px;animation:pop .3s ease-out}
  .head{display:flex;align-items:center;gap:10px}
  .res{font-size:20px;font-weight:800;line-height:1.15}
  .rw{font-weight:800;font-size:14px}
  .wordrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .ans{font-size:30px;font-weight:800;text-transform:uppercase;letter-spacing:.06em}
  .spk{border:none;border-radius:12px;width:38px;height:38px;font-size:17px}
  .tr{font-weight:800;font-size:15px}
  .ex{background:none;border:none;padding:0;text-align:left;font-size:15px;font-weight:700;line-height:1.4;display:flex;flex-direction:column;gap:2px}
  .ex small{font-size:13px;font-weight:600}
  .stats{display:grid;grid-template-columns:repeat(4,1fr);text-align:center}
  .stats div{display:flex;flex-direction:column}
  .stats b{font-size:20px}
  .stats small{font-size:11px;font-weight:700}
  .dist{display:flex;flex-direction:column;gap:3px}
  .drow{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800}
  .drow span{width:10px}
  .dbar{border-radius:5px;padding:1px 6px;text-align:right;color:#FFFFFF;font-size:12px;min-width:18px}
  .foot{display:flex;align-items:center;justify-content:space-between;gap:8px}
  .btn2{background:none;border:2px solid;border-radius:12px;padding:8px 12px;font-weight:800;font-size:14px}
  .indeck{font-weight:800;font-size:14px}
  .next{font-size:12px;font-weight:700}
  .btn{width:100%;height:52px;border:none;border-radius:16px;font-weight:800;font-size:17px}
  .main{background:#FF7A45;color:#14182B;box-shadow:0 5px 0 #D9541A}
</style>
