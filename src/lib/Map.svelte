<script>
  import { region } from './data/kampus.js'
  import { game, stopState, currentIndex, dueWords } from './game.svelte.js'
  import Fox from './Fox.svelte'

  let { t, onStart, onReview, onToggleTheme } = $props()

  const SEG = [
    'M175 1040 L175 990',
    'C 175 950, 260 930, 260 880',
    'C 260 830, 150 840, 150 790',
    'C 150 740, 254 740, 254 690',
    'C 254 640, 148 630, 148 580',
    'C 148 530, 240 520, 240 470',
    'C 240 410, 138 400, 138 340',
    'C 138 280, 250 260, 250 200',
    'C 250 140, 210 60, 210 0',
  ]
  const fullPath = SEG.join(' ')

  let cur = $derived(currentIndex())
  let doneCount = $derived(game.doneStops.length)
  let progressPath = $derived(SEG.slice(0, Math.min(cur, SEG.length - 1) + 1).join(' '))
  let fogH = $derived(cur < region.stops.length ? Math.max(0, region.stops[cur].y - 60) : 0)
  let due = $derived(dueWords().length)
  let weekMin = $derived(Math.round(game.week.seconds / 60))
  let ringDash = $derived(Math.min(1, weekMin / game.weekGoalMin) * 113)

  let mapEl
  $effect(() => {
    if (!mapEl) return
    const s = region.stops[Math.min(cur, region.stops.length - 1)]
    mapEl.scrollTop = s.y - mapEl.clientHeight * 0.55
  })

  function peekAhead() {
    mapEl?.scrollTo({ top: 0, behavior: 'smooth' })
  }
</script>

<div class="screen" style:background={t.bg} style:color={t.ink}>
  <header class="top">
    <div class="pills">
      <div class="pill" style:background={t.pillA}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8590C" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>
        {game.streak} gün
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
    <div>
      <div class="rlabel">BÖLGE 1</div>
      <div class="display rname">{region.name}</div>
      <div class="rsub">{region.stops.length} duraktan {doneCount}'ü tamam</div>
    </div>
    <div class="bars">
      {#each region.stops as s, i}
        <div class="bar" style:background={stopState(i) === 'done' ? '#27AE60' : stopState(i) === 'current' ? '#FF7A45' : '#4A5070'}></div>
      {/each}
    </div>
  </div>

  <div class="map" bind:this={mapEl} style:background={t.grass}>
    <div class="world">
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
        <ellipse cx="80" cy="150" rx="110" ry="60" fill="{t.grass2}"/>
      <ellipse cx="330" cy="400" rx="100" ry="70" fill="{t.grass2}"/>
      <ellipse cx="60" cy="660" rx="110" ry="70" fill="{t.grass2}"/>
      <ellipse cx="340" cy="900" rx="100" ry="80" fill="{t.grass2}"/>

      <g>
        <rect x="44" y="955" width="12" height="56" rx="3" fill="{t.wall}"/><rect x="104" y="955" width="12" height="56" rx="3" fill="{t.wall}"/>
        <path d="M44 962 Q80 924 116 962" fill="none" stroke="{t.roof}" stroke-width="8" stroke-linecap="round"/>
        <rect x="58" y="942" width="44" height="14" rx="3" fill="#1D5FC0"/>
      </g>
      <g>
        <rect x="300" y="856" width="72" height="46" rx="4" fill="{t.wall}"/>
        <path d="M294 858 L336 830 L378 858 Z" fill="{t.roof}"/>
        <rect x="308" y="866" width="8" height="36" fill="{t.col}"/><rect x="324" y="866" width="8" height="36" fill="{t.col}"/><rect x="340" y="866" width="8" height="36" fill="{t.col}"/><rect x="356" y="866" width="8" height="36" fill="{t.col}"/>
      </g>
      <g>
        <rect x="22" y="764" width="76" height="44" rx="4" fill="{t.wall}"/>
        <path d="M18 766 L102 766 L94 750 L26 750 Z" fill="#2F80ED"/>
        <path d="M26 766 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8" fill="none" stroke="#FFF8EF" stroke-width="2"/>
        <rect x="50" y="786" width="18" height="22" rx="2" fill="{t.col}"/><circle cx="84" cy="796" r="6" fill="{t.window}" class="glow"/>
      </g>
      <g>
        <rect x="28" y="646" width="108" height="58" rx="5" fill="{t.wall}"/>
        <path d="M22 650 L82 618 L142 650 Z" fill="#C2410C"/>
        <rect x="40" y="662" width="14" height="14" rx="2" fill="{t.window}" class="glow"/><rect x="62" y="662" width="14" height="14" rx="2" fill="{t.window}" class="glow"/><rect x="110" y="662" width="14" height="14" rx="2" fill="{t.window}" class="glow"/>
        <rect x="84" y="680" width="20" height="24" rx="2" fill="{t.col}"/>
      </g>
      <g>
        <path d="M206 594 L226 562 L246 594 Z" fill="#EB5757"/><path d="M250 594 L272 556 L294 594 Z" fill="#F2C94C"/><path d="M298 594 L318 562 L338 594 Z" fill="#2F80ED"/>
        <path d="M216 560 Q272 540 330 560" fill="none" stroke="{t.muted}" stroke-width="1.5"/>
        <path d="M228 554 l4 8 l4 -9 M252 549 l4 8 l4 -8 M278 547 l4 8 l4 -8 M304 550 l4 8 l4 -8" fill="none" stroke="#FF7A45" stroke-width="3"/>
      </g>
      <g>
        <rect x="284" y="436" width="96" height="64" rx="6" fill="{t.wall}"/>
        <rect x="278" y="428" width="108" height="12" rx="3" fill="#1D5FC0"/>
        <rect x="294" y="452" width="14" height="14" rx="2" fill="{t.window}" class="glow"/><rect x="316" y="452" width="14" height="14" rx="2" fill="{t.window}" class="glow"/>
        <rect x="320" y="476" width="20" height="24" rx="2" fill="{t.col}"/>
        <circle cx="362" cy="470" r="10" fill="none" stroke="#F2C94C" stroke-width="3"/><circle cx="362" cy="470" r="3.5" fill="#F2C94C"/>
      </g>
      <g>
        <rect x="216" y="312" width="100" height="56" rx="6" fill="{t.wall}"/>
        <path d="M244 312 A22 22 0 0 1 288 312 Z" fill="#7C6BD6"/>
        <rect x="262" y="284" width="8" height="8" rx="2" fill="#7C6BD6"/>
        <rect x="226" y="328" width="12" height="14" rx="2" fill="{t.window}" class="glow"/><rect x="294" y="328" width="12" height="14" rx="2" fill="{t.window}" class="glow"/>
        <rect x="256" y="342" width="20" height="26" rx="2" fill="{t.col}"/>
      </g>
      <g>
        <rect x="74" y="146" width="50" height="62" rx="4" fill="{t.wall}"/><rect x="176" y="146" width="22" height="62" rx="4" fill="{t.wall}"/>
        <rect x="124" y="70" width="52" height="138" rx="4" fill="{t.wall}"/>
        <path d="M118 74 L150 40 L182 74 Z" fill="{t.roof}"/>
        <circle cx="150" cy="98" r="15" fill="{t.pondShine}" stroke="{t.roof}" stroke-width="3"/>
        <path d="M150 89 V98 H158" fill="none" stroke="{t.roof}" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="138" y="170" width="24" height="38" rx="3" fill="{t.col}"/>
        <rect x="84" y="160" width="12" height="12" rx="2" fill="{t.window}" class="glow"/><rect x="102" y="160" width="12" height="12" rx="2" fill="{t.window}" class="glow"/>
      </g>
      <g>
        <rect x="14" y="236" width="94" height="52" rx="10" fill="{t.tree2}"/>
        <rect x="20" y="242" width="82" height="40" rx="8" fill="none" stroke="#FFF8EF" stroke-width="2" opacity="0.7"/>
        <line x1="61" y1="242" x2="61" y2="282" stroke="#FFF8EF" stroke-width="2" opacity="0.7"/>
      </g>
      <ellipse cx="72" cy="896" rx="48" ry="24" fill="{t.pond}"/><ellipse cx="62" cy="890" rx="14" ry="4" fill="{t.pondShine}"/>
      <circle cx="350" cy="700" r="22" fill="{t.pathEdge}"/><circle cx="350" cy="700" r="16" fill="{t.pond}"/><circle cx="350" cy="700" r="5" fill="{t.pondShine}"/>

      <rect x="349" y="1004" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="352" cy="990" r="20" fill="{t.tree}"/><circle cx="361" cy="982" r="12" fill="{t.tree2}"/><rect x="297" y="1028" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="300" cy="1020" r="14" fill="{t.tree}"/><circle cx="306" cy="1014" r="8" fill="{t.tree2}"/><rect x="27" y="1030" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="30" cy="1020" r="16" fill="{t.tree}"/><circle cx="37" cy="1014" r="10" fill="{t.tree2}"/>
      <rect x="41" y="843" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="44" cy="836" r="13" fill="{t.tree}"/><circle cx="50" cy="831" r="8" fill="{t.tree2}"/><rect x="357" y="800" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="360" cy="790" r="16" fill="{t.tree}"/><circle cx="367" cy="784" r="10" fill="{t.tree2}"/>
      <rect x="19" y="572" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="22" cy="560" r="18" fill="{t.tree}"/><circle cx="30" cy="553" r="11" fill="{t.tree2}"/>
      <rect x="147" y="448" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="150" cy="440" r="14" fill="{t.tree}"/><circle cx="156" cy="434" r="8" fill="{t.tree2}"/><rect x="37" y="434" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="40" cy="420" r="20" fill="{t.tree}"/><circle cx="49" cy="412" r="12" fill="{t.tree2}"/>
      <rect x="357" y="312" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="360" cy="300" r="18" fill="{t.tree}"/><circle cx="368" cy="293" r="11" fill="{t.tree2}"/><rect x="27" y="340" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="30" cy="330" r="16" fill="{t.tree}"/><circle cx="37" cy="324" r="10" fill="{t.tree2}"/><rect x="289" y="127" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="292" cy="120" r="13" fill="{t.tree}"/><circle cx="298" cy="115" r="8" fill="{t.tree2}"/><rect x="337" y="84" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="340" cy="70" r="20" fill="{t.tree}"/><circle cx="349" cy="62" r="12" fill="{t.tree2}"/><rect x="37" y="52" width="6" height="14" rx="2" fill="#8B5E3C"/><circle cx="40" cy="40" r="18" fill="{t.tree}"/><circle cx="48" cy="33" r="11" fill="{t.tree2}"/>
      <circle cx="120" cy="840" r="3" fill="#F2C94C"/><circle cx="128" cy="845" r="3" fill="#EB5757"/><circle cx="114" cy="848" r="3" fill="#FFF8EF"/><circle cx="300" cy="760" r="3" fill="#F2C94C"/><circle cx="308" cy="765" r="3" fill="#EB5757"/><circle cx="294" cy="768" r="3" fill="#FFF8EF"/><circle cx="320" cy="610" r="3" fill="#F2C94C"/><circle cx="328" cy="615" r="3" fill="#EB5757"/><circle cx="314" cy="618" r="3" fill="#FFF8EF"/><circle cx="100" cy="500" r="3" fill="#F2C94C"/><circle cx="108" cy="505" r="3" fill="#EB5757"/><circle cx="94" cy="508" r="3" fill="#FFF8EF"/><circle cx="330" cy="180" r="3" fill="#F2C94C"/><circle cx="338" cy="185" r="3" fill="#EB5757"/><circle cx="324" cy="188" r="3" fill="#FFF8EF"/><circle cx="60" cy="120" r="3" fill="#F2C94C"/><circle cx="68" cy="125" r="3" fill="#EB5757"/><circle cx="54" cy="128" r="3" fill="#FFF8EF"/>
      <rect x="196" y="920" width="34" height="6" rx="3" fill="#8B5E3C"/><rect x="200" y="926" width="3" height="8" fill="#8B5E3C"/><rect x="223" y="926" width="3" height="8" fill="#8B5E3C"/>
      <rect x="108" y="738" width="3" height="28" fill="{t.lampPole}"/><circle cx="109.5" cy="736" r="7" fill="{t.lamp}" class="glow"/><rect x="128" y="930" width="3" height="28" fill="{t.lampPole}"/><circle cx="129.5" cy="928" r="7" fill="{t.lamp}" class="glow"/><rect x="60" y="360" width="3" height="28" fill="{t.lampPole}"/><circle cx="61.5" cy="358" r="7" fill="{t.lamp}" class="glow"/>
      
        <rect x="0" y="0" width="390" height={fogH} fill="url(#fog)"/>
      </svg>

      {#each region.stops as s, i}
        {@const st = stopState(i)}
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
      <div class="nextregion">Sıradaki bölge: {region.next}</div>
    </div>
  </div>

  <div class="bottomcard" style:background={t.grass}>
    <button class="review" style:background={t.surface} style:border-color={t.border} disabled={due === 0} onclick={onReview}>
      <div>
        <div class="rtitle">Tekrar zamanı</div>
        <div class="rdesc" style:color={t.muted}>{due > 0 ? `${due} kelime seni bekliyor` : 'Şimdilik tekrar edilecek kelime yok'}</div>
      </div>
      <div class="rbadge" style:background={due > 0 ? '#FF7A45' : t.tile} style:color={due > 0 ? '#14182B' : t.muted}>{due}</div>
    </button>
  </div>

</div>

<style>
  .screen{flex:1;min-height:0;display:flex;flex-direction:column;position:relative;overflow:hidden}
  .top{display:flex;justify-content:space-between;align-items:center;padding:max(14px, env(safe-area-inset-top)) 16px 8px 20px}
  .pills{display:flex;gap:8px}
  .pill{display:flex;align-items:center;gap:6px;border-radius:999px;padding:6px 12px;font-weight:800;font-size:15px}
  .week{display:flex;align-items:center;gap:6px}
  .weektxt{font-size:12px;line-height:1.2;display:flex;flex-direction:column}
  .themebtn{width:44px;height:44px;border-radius:14px;border:none;display:flex;align-items:center;justify-content:center}
  .region{margin:6px 16px 0;color:#FFF8EF;border-radius:20px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2}
  .rlabel{font-size:12px;font-weight:800;letter-spacing:.08em;color:#FFB08F}
  .rname{font-size:26px;font-weight:800;line-height:1.1}
  .rsub{font-size:13px;color:#C9CBD6}
  .bars{display:flex;gap:4px}
  .bar{width:10px;height:28px;border-radius:5px}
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
  .nextregion{position:absolute;left:180px;top:12px;font-size:12px;font-weight:800;background:#14182B;color:#FFF8EF;padding:6px 10px;border-radius:10px;white-space:nowrap}
  .bottomcard{padding:0 16px 12px}
  .review{width:100%;border:2px solid;border-radius:18px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;text-align:left}
  .review:disabled{cursor:default;opacity:.85}
  .rtitle{font-weight:800;font-size:15px}
  .rdesc{font-size:13px}
  .rbadge{min-width:34px;height:34px;border-radius:10px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 8px}
</style>
