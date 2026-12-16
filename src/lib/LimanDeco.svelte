<svelte:options namespace="svg" />

<script>
  // Bölge 3 dünyası: Leixões limanı. Duraklar (Kampüs yoluyla aynı):
  // Rıhtım (175,990) · Lojistik ofisi (260,880) · Balıkçı pazarı (150,790) · Feribot (254,690)
  // Deniz feneri (148,580) · Tersane (240,470) · Gümrük (138,340) · Veda iskelesi (250,200)
  let { t } = $props()
  const BOX = ['#EB5757', '#2F80ED', '#F2994A', '#27AE60', '#9B51E0', '#F2C94C']
  const wave = (x, y, n = 3) => `M${x} ${y}` + ' q6 -4 12 0 t12 0'.repeat(n)
</script>

<!-- zemin: beton rıhtım lekeleri -->
<ellipse cx="320" cy="140" rx="90" ry="50" fill={t.harbor2}/>
<ellipse cx="70" cy="420" rx="90" ry="50" fill={t.harbor2}/>
<ellipse cx="330" cy="560" rx="80" ry="40" fill={t.harbor2}/>
<ellipse cx="80" cy="880" rx="90" ry="50" fill={t.harbor2}/>

<!-- AÇIK DENİZ: en üstte okyanus şeridi -->
<rect x="0" y="0" width="390" height="70" fill={t.sea}/>
<path d={wave(20, 24, 4) + ' ' + wave(170, 44, 4) + ' ' + wave(290, 18, 3)} fill="none" stroke={t.seaShine} stroke-width="2" stroke-linecap="round"/>
<!-- uzakta yelkenli -->
<g><path d="M40 52 L78 52 L72 60 L46 60 Z" fill={t.wall}/><rect x="58" y="30" width="2" height="22" fill={t.lampPole}/><path d="M60 31 L74 50 L60 50 Z" fill="#FFF8EF"/></g>

<!-- 1 · RIHTIM: sol altta konteyner gemisi, sağda konteyner yığını -->
<rect x="0" y="900" width="110" height="140" fill={t.sea}/>
<path d={wave(6, 930, 3) + ' ' + wave(30, 1020, 3)} fill="none" stroke={t.seaShine} stroke-width="2" stroke-linecap="round"/>
<rect x="108" y="900" width="6" height="140" fill={t.lampPole} opacity="0.5"/>
<g>
  <path d="M4 980 L104 980 L94 1004 L14 1004 Z" fill="#1D5FC0"/>
  <rect x="8" y="1000" width="88" height="4" fill="#C0392B"/>
  {#each [0, 1, 2, 3, 4] as i}
    <rect x={14 + i * 14} y="966" width="13" height="13" fill={BOX[i]}/>
    <rect x={14 + i * 14} y="953" width="13" height="13" fill={BOX[(i + 3) % 6]}/>
  {/each}
  <rect x="86" y="950" width="12" height="30" fill={t.wall}/><rect x="88" y="954" width="8" height="5" fill={t.window} class="glow"/>
</g>
<!-- babalar (bollard) -->
{#each [930, 970, 1010] as y}<rect x="118" y={y} width="8" height="9" rx="3" fill={t.lampPole}/>{/each}
<g>
  {#each [0, 1, 2] as r}
    {#each [0, 1, 2] as c}
      <rect x={292 + c * 30} y={980 - r * 15} width="28" height="13" rx="1" fill={BOX[(r * 3 + c) % 6]}/>
      <path d="M{296 + c * 30} {982 - r * 15} v9 M{302 + c * 30} {982 - r * 15} v9 M{308 + c * 30} {982 - r * 15} v9 M{314 + c * 30} {982 - r * 15} v9" stroke="#000" stroke-opacity="0.15" stroke-width="1.5"/>
    {/each}
  {/each}
</g>

<!-- 2 · LOJİSTİK OFİSİ: sağda cam bina -->
<g>
  <rect x="300" y="812" width="80" height="94" rx="4" fill={t.glass}/>
  {#each [0, 1, 2, 3] as r}{#each [0, 1, 2] as c}<rect x={308 + c * 24} y={820 + r * 20} width="18" height="13" rx="1" fill={t.window} class="glow" opacity="0.8"/>{/each}{/each}
  <rect x="300" y="806" width="80" height="8" rx="2" fill={t.lampPole}/>
  <rect x="330" y="888" width="20" height="18" fill={t.col}/>
  <text x="340" y="802" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="11" fill={t.accentText}>ATLÂNTICO</text>
</g>

<!-- 3 · BALIKÇI PAZARI: solda tezgâhlar, tenteler, balıklar -->
<g>
  {#each [0, 1, 2] as i}
    <rect x={14 + i * 36} y="776" width="32" height="26" rx="3" fill={t.wall}/>
    <path d="M{12 + i * 36} 778 L{48 + i * 36} 778 L{44 + i * 36} 764 L{16 + i * 36} 764 Z" fill={i % 2 ? '#2F80ED' : '#EB5757'}/>
    <path d="M{16 + i * 36} 778 l5 5 l5 -5 l5 5 l5 -5 l5 5 l5 -5" fill="none" stroke="#FFF8EF" stroke-width="1.6"/>
    <rect x={16 + i * 36} y="788" width="28" height="6" rx="2" fill={t.pondShine}/>
    <path d="M{20 + i * 36} 791 q4 -3 8 0 l3 -2 v4 l-3 -2 q-4 3 -8 0 Z M{32 + i * 36} 791 q4 -3 8 0 l2 -2 v4 l-2 -2 q-4 3 -8 0 Z" fill="#A9ADC2"/>
  {/each}
</g>
<!-- ızgara dumanı -->
<path d="M118 760 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke={t.lampPole} stroke-width="2" opacity="0.5" class="smoke"/>

<!-- 4 · FERİBOT: Douro'nun ağzı, yol köprüden geçer -->
<rect x="0" y="608" width="390" height="40" fill={t.sea}/>
<path d={wave(20, 620, 3) + ' ' + wave(160, 636, 2) + ' ' + wave(330, 626, 2)} fill="none" stroke={t.seaShine} stroke-width="2" stroke-linecap="round"/>
<defs><clipPath id="limanriver"><rect x="0" y="602" width="390" height="52"/></clipPath></defs>
<g clip-path="url(#limanriver)">
  <path d="M254 690 C 254 640, 148 630, 148 580" fill="none" stroke={t.lampPole} stroke-width="38" stroke-linecap="butt"/>
  <path d="M254 690 C 254 640, 148 630, 148 580" fill="none" stroke={t.pathEdge} stroke-width="32"/>
  <path d="M254 690 C 254 640, 148 630, 148 580" fill="none" stroke={t.path} stroke-width="22"/>
</g>
<g class="ferry">
  <path d="M300 634 L376 634 L368 646 L308 646 Z" fill={t.wall}/>
  <rect x="314" y="622" width="44" height="12" rx="2" fill="#F2C94C"/>
  {#each [0, 1, 2, 3] as i}<rect x={318 + i * 10} y="625" width="6" height="5" rx="1" fill={t.window} class="glow"/>{/each}
  <rect x="340" y="612" width="5" height="10" fill="#EB5757"/>
</g>
<!-- iskele -->
<rect x="296" y="648" width="70" height="10" fill={t.roof}/>
{#each [302, 322, 342, 360] as x}<rect x={x} y="658" width="4" height="14" fill={t.roof}/>{/each}

<!-- 5 · DENİZ FENERİ: solda uçurum ve fener -->
<path d="M0 600 L0 520 Q30 500 70 512 Q100 520 108 560 L112 600 Z" fill={t.lampPole} opacity="0.55"/>
<g>
  <path d="M50 512 L56 448 L78 448 L84 512 Z" fill="#FFF8EF"/>
  <rect x="52" y="470" width="30" height="9" fill="#EB5757"/><rect x="51" y="492" width="32" height="9" fill="#EB5757"/>
  <rect x="54" y="436" width="26" height="12" rx="2" fill={t.lamp} class="glow"/>
  <path d="M52 436 L67 424 L82 436 Z" fill="#C0392B"/>
  <path d="M80 440 L150 420 L150 456 Z" fill={t.lamp} opacity="0.25" class="beam"/>
</g>

<!-- 6 · TERSANE: sağda dev vinç ve kızakta gemi gövdesi -->
<g>
  <rect x="352" y="370" width="8" height="120" fill="#F2994A"/>
  <path d="M352 380 L300 380 L300 386 L360 386 Z" fill="#F2994A"/>
  <path d="M356 380 L380 380" stroke="#F2994A" stroke-width="6"/><rect x="374" y="384" width="12" height="12" fill={t.lampPole}/>
  {#each [390, 410, 430, 450, 470] as y}<path d="M352 {y} l8 10 M360 {y} l-8 10" stroke="#C96B1E" stroke-width="1.5"/>{/each}
  <line x1="310" y1="386" x2="310" y2="420" stroke={t.lampPole} stroke-width="1.5"/>
  <rect x="300" y="420" width="22" height="10" fill={BOX[1]}/>
  <path d="M288 496 L380 496 L368 520 L300 520 Z" fill="#C0392B"/>
  <path d="M288 496 L380 496 L376 506 L292 506 Z" fill={t.lampPole}/>
  {#each [304, 324, 344] as x}<circle cx={x} cy="512" r="2" fill="#7A3A2A"/>{/each}
</g>

<!-- 7 · GÜMRÜK: solda kulübe, bariyer ve bayrak -->
<g>
  <rect x="24" y="312" width="54" height="40" rx="3" fill={t.wall}/>
  <rect x="20" y="306" width="62" height="8" rx="2" fill="#2F80ED"/>
  <rect x="32" y="322" width="16" height="12" rx="1" fill={t.window} class="glow"/><rect x="56" y="330" width="14" height="22" fill={t.col}/>
  <text x="51" y="303" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="10" fill={t.accentText}>ALFÂNDEGA</text>
  <rect x="86" y="332" width="6" height="20" fill={t.lampPole}/>
  <path d="M90 336 L124 330" stroke="#EB5757" stroke-width="5" stroke-linecap="round"/>
  <path d="M100 334 L106 333 M114 332 L120 331" stroke="#FFF8EF" stroke-width="5"/>
  <rect x="10" y="270" width="2" height="40" fill={t.lampPole}/>
  <path d="M12 272 h18 v12 h-18 Z" fill="#27AE60"/><path d="M19 272 h11 v12 h-11 Z" fill="#EB5757"/>
</g>

<!-- 8 · VEDA İSKELESİ: sağda tahta iskele, bayraklar, ışıklar -->
<rect x="282" y="70" width="108" height="110" fill={t.sea}/>
<path d={wave(296, 120, 2) + ' ' + wave(330, 160, 2)} fill="none" stroke={t.seaShine} stroke-width="2" stroke-linecap="round"/>
<g>
  <rect x="292" y="196" width="94" height="18" fill={t.roof}/>
  {#each [0, 1, 2, 3, 4, 5, 6] as i}<line x1={296 + i * 13} y1="196" x2={296 + i * 13} y2="214" stroke="#000" stroke-opacity="0.2"/>{/each}
  {#each [300, 330, 360] as x}<rect x={x} y="214" width="5" height="14" fill={t.roof}/>{/each}
  <rect x="294" y="160" width="3" height="36" fill={t.lampPole}/><rect x="380" y="160" width="3" height="36" fill={t.lampPole}/>
  <path d="M296 164 Q338 182 381 164" fill="none" stroke={t.lampPole} stroke-width="1"/>
  {#each [0, 1, 2, 3, 4, 5, 6] as i}
    <path d="M{302 + i * 11} {167 + Math.sin(i / 6 * Math.PI) * 9} l5 10 l5 -10 Z" fill={BOX[i % 6]}/>
  {/each}
  <!-- kayık -->
  <path d="M310 140 Q334 152 358 140 L352 148 Q334 156 316 148 Z" fill="#2F80ED"/>
</g>

<!-- martılar -->
<g class="gulls" fill="none" stroke={t.ink} stroke-width="2" stroke-linecap="round" opacity="0.55">
  <path d="M120 120 q6 -6 12 0 q6 -6 12 0"/>
  <path d="M200 96 q5 -5 10 0 q5 -5 10 0"/>
  <path d="M330 260 q5 -5 10 0 q5 -5 10 0"/>
  <path d="M40 700 q5 -5 10 0 q5 -5 10 0"/>
</g>

<style>
  .glow{transition:fill .3s}
  .ferry{animation:sail 6s ease-in-out infinite alternate}
  @keyframes sail{from{transform:translateX(0)}to{transform:translateX(-14px)}}
  .beam{animation:beam 3s ease-in-out infinite}
  @keyframes beam{0%,100%{opacity:.1}50%{opacity:.35}}
  .gulls{animation:gull 4s ease-in-out infinite alternate}
  @keyframes gull{from{transform:translate(0,0)}to{transform:translate(8px,-6px)}}
  .smoke{animation:beam 2.5s ease-in-out infinite}
</style>
