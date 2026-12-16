<script>
  import { fly } from 'svelte/transition'
  import { regions } from './data/regions.js'
  import { game, stopState, currentIndex, dueWords, regionUnlocked, regionDone, streakNow, todayXp, chestReady, openChest, today, puzzleDoneToday } from './game.svelte.js'
  import Fox from './Fox.svelte'
  import KampusDeco from './KampusDeco.svelte'
  import SehirDeco from './SehirDeco.svelte'
  import LimanDeco from './LimanDeco.svelte'

  let { t, ri, onRegion, onStart, onReview, onQuick, onToggleTheme, onBoss } = $props()

  const DECO = { kampus: KampusDeco, sehir: SehirDeco, liman: LimanDeco }

  let region = $derived(regions[ri])
  let Deco = $derived(DECO[region.id])
  let unlocked = $derived(regionUnlocked(ri))
  let nextUnlocked = $derived(ri + 1 < regions.length && regionUnlocked(ri + 1))
  let SEG = $derived(region.path)
  let fullPath = $derived(SEG.join(' '))

  let cur = $derived(currentIndex(region))
  let doneCount = $derived(region.stops.filter(s => game.doneStops.includes(s.id)).length)
  let progressPath = $derived(SEG.slice(0, Math.min(cur, SEG.length - 1) + 1).join(' '))
  let fogH = $derived(!unlocked ? 1040 : cur < region.stops.length ? Math.max(0, region.stops[cur].y - 60) : 0)
  let due = $derived(dueWords().length)
  let weekMin = $derived(Math.round(game.week.seconds / 60))
  let ringDash = $derived(Math.min(1, weekMin / game.weekGoalMin) * 113)
  let dir = $state(1)   // geçiş yönü: 1 = sonraki bölge (yukarıdan gelir)
  let hint = $state('')
  let tx = $derived(todayXp())
  let goalPct = $derived(Math.min(100, (tx / game.dailyGoal) * 100))
  let ready = $derived(chestReady())
  let chestDone = $derived(game.chestDay === today())
  let chestGold = $state(0)
  function claim() {
    const g = openChest()
    if (g) { chestGold = g; setTimeout(() => (chestGold = 0), 2600) }
  }

  let mapEl
  $effect(() => {
    region
    if (!mapEl) return
    const s = region.stops[Math.min(cur, region.stops.length - 1)]
    requestAnimationFrame(() => { if (mapEl) mapEl.scrollTop = s.y - mapEl.clientHeight * 0.55 })
  })

  function peekAhead() {
    mapEl?.scrollTo({ top: 0, behavior: 'smooth' })
  }
  function go(n) {
    if (n < 0 || n >= regions.length) return
    if (!regionUnlocked(n)) {
      hint = `${regions[n].name} için önce ${region.name} bölgesinin 8 durağını bitir.`
      setTimeout(() => (hint = ''), 2600)
      peekAhead()
      return
    }
    dir = n > ri ? 1 : -1
    onRegion(n)
  }
</script>

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header class="top">
    <div class="pills">
      <div class="pill" style:background={t.pillA}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8590C" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>
        {streakNow()} gün{#if game.shields > 0}<span class="shield" title="Seri koruyucu">🛡️{game.shields}</span>{/if}
      </div>
      <div class="pill" style:background={t.pillB}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D69E2E" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.5h5"/></svg>
        {game.gold}
      </div>
    </div>
    <div class="week">
      <svg width="40" height="40" viewBox="0 0 44 44" role="img" aria-label="Haftalık hedef: {game.weekGoalMin} dakikanın {weekMin}'i">
        <circle cx="22" cy="22" r="18" fill="none" stroke={t.ringBg} stroke-width="5"/>
        <circle cx="22" cy="22" r="18" fill="none" stroke="#2F80ED" stroke-width="5" stroke-linecap="round" stroke-dasharray="{ringDash} 113" transform="rotate(-90 22 22)"/>
      </svg>
      <div class="weektxt"><b>{weekMin}/{game.weekGoalMin} dk</b><span style:color={t.muted}>bu hafta</span></div>
      <button class="themebtn" style:background={t.pillC} onclick={onToggleTheme} aria-label={game.dark ? 'Aydınlık moda geç' : 'Karanlık moda geç'}>
        {#if game.dark}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F2C94C" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>
        {:else}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3C4054" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>
        {/if}
      </button>
    </div>
  </header>

  <div class="region" style:background={t.card}>
    <button class="arrow" disabled={ri === 0} onclick={() => go(ri - 1)} aria-label="Önceki bölge">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
    </button>
    <div class="rmain">
      <div class="rlabel">BÖLGE {region.num} · {region.level}</div>
      <div class="display rname">{region.name}</div>
      <div class="rsub">{unlocked ? `${region.stops.length} duraktan ${doneCount}'ü tamam` : 'Kilitli'}</div>
      {#if unlocked && regionDone(region)}
        <button class="bosschip" class:won={game.bossWins[region.id]} onclick={() => onBoss?.(region)}>
          {game.bossWins[region.id] ? '🏆 Final kazanıldı · tekrar' : '👑 Bölge Finali hazır!'}
        </button>
      {/if}
    </div>
    <div class="bars">
      {#each region.stops as s, i}
        <div class="bar" style:background={stopState(region, i) === 'done' ? '#27AE60' : stopState(region, i) === 'current' ? '#FF7A45' : '#4A5070'}></div>
      {/each}
    </div>
    <button class="arrow" disabled={ri >= regions.length - 1} onclick={() => go(ri + 1)} aria-label="Sonraki bölge">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>
    </button>
  </div>

  <div class="map" bind:this={mapEl} style:background={t[region.ground]}>
    {#key region.id}
    <div class="world" in:fly={{ y: -dir * 500, duration: 550, opacity: 0.2 }}>
      <svg width="390" height="1040" viewBox="0 0 390 1040" class="worldsvg" aria-hidden="true">
        <defs>
          <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color={t.fog} stop-opacity="0.62"/>
            <stop offset="0.75" stop-color={t.fog} stop-opacity="0.3"/>
            <stop offset="1" stop-color={t.fog} stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d={fullPath} fill="none" stroke={t.pathEdge} stroke-width="30" stroke-linecap="round"/>
        <path d={fullPath} fill="none" stroke={t.path} stroke-width="22" stroke-linecap="round"/>
        <path d={progressPath} fill="none" stroke="#FFB08F" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"/>
        <Deco {t} />
        <rect x="0" y="0" width="390" height={fogH} fill="url(#fog)"/>
      </svg>

      {#each region.stops as s, i}
        {@const st = stopState(region, i)}
        {@const right = s.x > 195}
        {#if st === 'current'}
          <div class="bubble bob" style:left="{s.x - 70}px" style:top="{s.y - 84}px">{s.name} · {s.words.length} kelime</div>
          <button class="node start display" style:left="{s.x - 42}px" style:top="{s.y - 42}px" style:box-shadow="0 7px 0 #D9541A, 0 0 0 8px {t.halo}" onclick={() => onStart(i)} aria-label="{s.name} durağını başlat">BAŞLA</button>
          <div class="fox" style:left="{right ? s.x - 108 : s.x + 46}px" style:top="{s.y}px"><Fox size={64} /></div>
        {:else if st === 'done'}
          <button class="node done" style:left="{s.x - 27}px" style:top="{s.y - 27}px" onclick={() => onStart(i)} aria-label="{s.name}, tamamlandı. Tekrar oyna">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>
          </button>
          <div class="label" style:background={t.label} style:color={t.ink} style:left={right ? 'auto' : `${s.x + 35}px`} style:right={right ? `${390 - s.x + 35}px` : 'auto'} style:top="{s.y - 10}px">{s.name}</div>
        {:else}
          <button class="node locked" style:left="{s.x - (s.final ? 32 : 25)}px" style:top="{s.y - (s.final ? 32 : 25)}px"
            style:width="{s.final ? 64 : 50}px" style:height="{s.final ? 64 : 50}px"
            style:background={t.lock} style:box-shadow="0 5px 0 {t.lockShadow}{s.final ? ', 0 0 0 5px #F2C94C' : ''}"
            onclick={peekAhead} aria-label="Kilitli: {s.name}">
            {#if s.final}
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#D69E2E" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>
            {:else}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={t.lockIcon} stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
            {/if}
          </button>
          <div class="label" style:background={t.label} style:color={s.final ? t.ink : t.muted} style:left={right ? 'auto' : `${s.x + 35}px`} style:right={right ? `${390 - s.x + 38}px` : 'auto'} style:top="{s.y - 10}px">{s.name}{s.final ? ' · final' : ''}</div>
        {/if}
      {/each}
      {#if ri + 1 < regions.length}
        <button class="nextregion" class:open={nextUnlocked} onclick={() => go(ri + 1)}>
          Sıradaki bölge: {regions[ri + 1].name}{nextUnlocked ? ' →' : ''}
        </button>
      {:else}
        <div class="nextregion">Sıradaki bölge: {region.next}</div>
      {/if}
      {#if !unlocked}
        <div class="lockcard" style:background={t.surface} style:border-color={t.border} style:color={t.ink}>
          <b>{region.name} kilitli</b>
          <span style:color={t.muted}>{regions[ri - 1].name} bölgesinin bütün duraklarını bitirince açılır.</span>
        </div>
      {/if}
    </div>
    {/key}
  </div>
  {#if hint}<div class="toast">{hint}</div>{/if}

  <div class="bottomcard" style:background={t[region.ground]}>
    <div class="daily" style:background={t.surface} style:border-color={ready ? '#F2C94C' : t.border}>
      <div class="dtop">
        <span class="dtitle">Bugünkü hedef</span>
        {#if ready}
          <button class="chestbtn" onclick={claim}>🎁 Sandığı aç</button>
        {:else if chestDone}
          <span class="dmeta" style:color={t.ok}>Tamam ✓ sandık açıldı</span>
        {:else}
          <span class="dmeta" style:color={t.muted}>{tx}/{game.dailyGoal} XP</span>
        {/if}
      </div>
      <div class="dbar" style:background={t.tile}><div style:width="{goalPct}%" style:background={goalPct >= 100 ? '#27AE60' : '#F2C94C'}></div></div>
    </div>
    <div class="row2">
      <button class="review" style:background={t.surface} style:border-color={t.border} disabled={due === 0} onclick={onReview}>
        <div>
          <div class="rtitle">Tekrar zamanı</div>
          <div class="rdesc" style:color={t.muted}>{due > 0 ? `${due} kelime bekliyor` : 'Şimdilik yok'}</div>
        </div>
        <div class="rbadge" style:background={due > 0 ? '#FF7A45' : t.tile} style:color={due > 0 ? '#14182B' : t.muted}>{due}</div>
      </button>
      <button class="quick" onclick={onQuick} aria-label="Oyunlar">
        <span class="qicon">⚡</span>
        <span class="qtxt">Oyunlar<small>{puzzleDoneToday() ? 'hızlı tur' : '🧩 bulmaca'}</small></span>
        {#if !puzzleDoneToday()}<span class="qdot"></span>{/if}
      </button>
    </div>
  </div>
  {#if chestGold}<div class="toast gold">🎁 +{chestGold} altın!</div>{/if}

</div>

<style>
  .screen{flex:1;min-height:0;display:flex;flex-direction:column;position:relative;overflow:hidden}
  .top{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:max(14px, env(safe-area-inset-top)) 12px 8px 14px}
  .pills{display:flex;gap:6px}
  .pill{display:flex;align-items:center;gap:5px;border-radius:999px;padding:6px 10px;font-weight:800;font-size:14px;white-space:nowrap}
  .week{display:flex;align-items:center;gap:5px}
  .weektxt{font-size:11px;line-height:1.2;display:flex;flex-direction:column;white-space:nowrap}
  .themebtn{width:44px;height:44px;border-radius:14px;border:none;display:flex;align-items:center;justify-content:center}
  .region{margin:6px 16px 0;color:#FFF8EF;border-radius:20px;padding:12px 8px;display:flex;gap:6px;align-items:center;position:relative;z-index:2}
  .rmain{flex:1;min-width:0}
  .bosschip{margin-top:6px;border:none;border-radius:999px;padding:4px 10px;font-weight:800;font-size:12px;background:#F2C94C;color:#14182B;animation:bob 1.8s ease-in-out infinite}
  .bosschip.won{background:#3A3218;color:#F2C94C;animation:none}
  .arrow{width:30px;height:44px;border:none;background:none;color:#FFF8EF;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .arrow:disabled{opacity:.25;cursor:default}
  .rlabel{font-size:12px;font-weight:800;letter-spacing:.08em;color:#FFB08F}
  .rname{font-size:26px;font-weight:800;line-height:1.1}
  .rsub{font-size:13px;color:#C9CBD6}
  .bars{display:flex;gap:3px}
  .bar{width:8px;height:26px;border-radius:4px}
  .map{position:relative;flex:1;margin-top:-24px;overflow-y:auto;overflow-x:hidden;scrollbar-width:none}
  .map::-webkit-scrollbar{display:none}
  .world{position:relative;width:390px;height:1040px;margin:0 auto}
  .worldsvg{position:absolute;left:0;top:0}
  .node{position:absolute;border:none;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center}
  .done{width:54px;height:54px;background:#27AE60;box-shadow:0 5px 0 #1C8048}
  .start{width:84px;height:84px;background:#FF7A45;font-weight:800;font-size:20px;color:#14182B;animation:pop .5s ease-out}
  .start:active,.done:active{transform:translateY(4px)}
  .label{position:absolute;font-size:12px;font-weight:800;padding:3px 8px;border-radius:8px;white-space:nowrap;pointer-events:none}
  .bubble{position:absolute;background:#14182B;color:#FFF8EF;font-size:13px;font-weight:800;padding:6px 12px;border-radius:12px;border:2px solid #FF7A45;white-space:nowrap}
  .fox{position:absolute;pointer-events:none}
  .nextregion{position:absolute;top:38px;right:28px;font-size:12px;font-weight:800;background:#14182B;color:#FFF8EF;padding:6px 10px;border-radius:10px;white-space:nowrap;border:2px solid transparent}
  .nextregion.open{border-color:#FF7A45;animation:bob 1.8s ease-in-out infinite}
  .lockcard{position:absolute;left:40px;right:40px;top:560px;border:2px solid;border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:4px;text-align:center;font-size:14px}
  .toast{position:absolute;left:24px;right:24px;bottom:90px;background:#14182B;color:#FFF8EF;border:2px solid #FF7A45;border-radius:14px;padding:10px 12px;font-weight:700;font-size:13px;z-index:5;animation:pop .3s ease-out}
  .bottomcard{padding:0 16px 12px;display:flex;flex-direction:column;gap:8px}
  .daily{border:2px solid;border-radius:16px;padding:8px 12px}
  .dtop{display:flex;justify-content:space-between;align-items:center;min-height:26px}
  .dtitle{font-weight:800;font-size:14px}
  .dmeta{font-weight:800;font-size:13px}
  .dbar{height:8px;border-radius:999px;overflow:hidden;margin-top:6px}
  .dbar div{height:100%;border-radius:999px;transition:width .4s}
  .chestbtn{border:none;border-radius:999px;background:#F2C94C;color:#14182B;font-weight:800;font-size:13px;padding:5px 12px;animation:bob 1.6s ease-in-out infinite}
  .row2{display:flex;gap:8px}
  .quick{flex-shrink:0;width:104px;border:none;border-radius:18px;background:#2F80ED;color:#FFFFFF;display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 4px 0 #1D5FC0}
  .quick{position:relative}
  .qdot{position:absolute;top:8px;right:8px;width:10px;height:10px;border-radius:50%;background:#EB5757;border:2px solid #2F80ED}
  .quick:active{transform:translateY(3px)}
  .qicon{font-size:22px}
  .qtxt{display:flex;flex-direction:column;font-weight:800;font-size:14px;line-height:1.1;text-align:left}
  .qtxt small{font-weight:700;font-size:11px;opacity:.85}
  .shield{margin-left:4px;font-size:12px}
  .toast.gold{bottom:200px;border-color:#F2C94C}
  .review{flex:1;min-width:0;border:2px solid;border-radius:18px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;text-align:left}
  .review:disabled{cursor:default;opacity:.85}
  .rtitle{font-weight:800;font-size:15px}
  .rdesc{font-size:13px}
  .rbadge{min-width:34px;height:34px;border-radius:10px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 8px}
</style>
