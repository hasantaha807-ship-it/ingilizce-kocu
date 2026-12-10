<svelte:options namespace="svg" />

<script>
  // Bölge 2 dünyası: Porto şehir merkezi. Her binanın yanındaki durak:
  // Gar (215,990) · Yeni ev (130,880) · Banka (240,790) · Sağlık (136,690)
  // Pazar (242,580) · Müze (150,470) · Belediye (252,340) · Kongre (140,200)
  let { t } = $props()
  const tiles = (x, y, cols, rows) => {
    const out = []
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push([x + c * 7, y + r * 7])
    return out
  }
</script>

<!-- zemin dokusu: kaldırım taşı lekeleri -->
<ellipse cx="70" cy="150" rx="100" ry="50" fill={t.pave2}/>
<ellipse cx="330" cy="420" rx="90" ry="60" fill={t.pave2}/>
<ellipse cx="60" cy="760" rx="90" ry="50" fill={t.pave2}/>
<ellipse cx="320" cy="880" rx="90" ry="60" fill={t.pave2}/>

<!-- RAYLAR + tren (Gar) -->
<rect x="0" y="1018" width="390" height="16" fill={t.pathEdge} opacity="0.35"/>
<line x1="0" y1="1021" x2="390" y2="1021" stroke={t.lampPole} stroke-width="2"/>
<line x1="0" y1="1031" x2="390" y2="1031" stroke={t.lampPole} stroke-width="2"/>
{#each Array(20) as _, i}<rect x={i * 20 + 4} y="1019" width="4" height="14" fill={t.roof} opacity="0.6"/>{/each}
<g>
  <rect x="14" y="994" width="74" height="24" rx="6" fill="#2F80ED"/>
  <rect x="90" y="994" width="74" height="24" rx="6" fill="#2F80ED"/>
  <rect x="20" y="999" width="12" height="9" rx="2" fill={t.window} class="glow"/><rect x="38" y="999" width="12" height="9" rx="2" fill={t.window} class="glow"/><rect x="56" y="999" width="12" height="9" rx="2" fill={t.window} class="glow"/>
  <rect x="96" y="999" width="12" height="9" rx="2" fill={t.window} class="glow"/><rect x="114" y="999" width="12" height="9" rx="2" fill={t.window} class="glow"/><rect x="132" y="999" width="12" height="9" rx="2" fill={t.window} class="glow"/>
  <rect x="14" y="1012" width="150" height="3" fill="#FFF8EF" opacity="0.7"/>
</g>
<!-- Gar binası (São Bento tarzı) -->
<g>
  <rect x="262" y="944" width="118" height="66" rx="4" fill={t.wall}/>
  <path d="M256 948 L321 918 L386 948 Z" fill={t.roof}/>
  <path d="M298 1010 V978 A23 23 0 0 1 344 978 V1010 Z" fill={t.col}/>
  <path d="M302 1010 V980 A19 19 0 0 1 340 980 V1010 Z" fill={t.window} class="glow" opacity="0.8"/>
  <circle cx="321" cy="932" r="8" fill={t.pondShine} stroke={t.roof} stroke-width="2"/>
  <path d="M321 927 V932 H325" fill="none" stroke={t.roof} stroke-width="1.6" stroke-linecap="round"/>
  {#each tiles(268, 958, 3, 6) as [x, y]}<rect {x} {y} width="5" height="5" fill={t.azul}/>{/each}
  {#each tiles(354, 958, 3, 6) as [x, y]}<rect {x} {y} width="5" height="5" fill={t.azul}/>{/each}
</g>
<!-- taksi -->
<g>
  <rect x="34" y="950" width="44" height="16" rx="5" fill="#F2C94C"/><rect x="42" y="942" width="26" height="10" rx="3" fill="#F2C94C"/>
  <rect x="45" y="944" width="9" height="7" rx="1" fill={t.window}/><rect x="56" y="944" width="9" height="7" rx="1" fill={t.window}/>
  <circle cx="44" cy="967" r="4.5" fill="#14182B"/><circle cx="68" cy="967" r="4.5" fill="#14182B"/>
</g>

<!-- Yeni ev: renkli dar evler, azulejo cepheler -->
<g>
  <rect x="8" y="838" width="28" height="70" fill="#F2C94C"/><path d="M6 840 L22 822 L38 840 Z" fill={t.terracotta}/>
  <rect x="36" y="830" width="30" height="78" fill={t.wall}/><path d="M34 832 L51 812 L68 832 Z" fill={t.terracotta}/>
  {#each tiles(39, 836, 4, 9) as [x, y]}<rect {x} {y} width="5" height="5" fill={t.azul} opacity="0.85"/>{/each}
  <rect x="66" y="846" width="26" height="62" fill="#E07A5F"/><path d="M64 848 L79 832 L94 848 Z" fill={t.terracotta}/>
  <rect x="14" y="852" width="9" height="12" rx="1" fill={t.window} class="glow"/><rect x="14" y="878" width="9" height="12" rx="1" fill={t.window} class="glow"/>
  <rect x="72" y="858" width="9" height="12" rx="1" fill={t.window} class="glow"/><rect x="72" y="884" width="14" height="24" rx="1" fill={t.col}/>
  <rect x="40" y="884" width="22" height="3" fill={t.lampPole}/><rect x="44" y="872" width="14" height="12" rx="1" fill={t.window} class="glow"/>
  <rect x="44" y="890" width="14" height="18" rx="1" fill={t.col}/>
</g>

<!-- Banka -->
<g>
  <rect x="286" y="758" width="92" height="52" rx="4" fill={t.wall}/>
  <path d="M280 760 L332 734 L384 760 Z" fill={t.col}/>
  <rect x="294" y="768" width="8" height="42" fill={t.col}/><rect x="310" y="768" width="8" height="42" fill={t.col}/>
  <rect x="346" y="768" width="8" height="42" fill={t.col}/><rect x="362" y="768" width="8" height="42" fill={t.col}/>
  <rect x="323" y="786" width="18" height="24" rx="2" fill={t.window} class="glow"/>
  <text x="332" y="755" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="14" fill="#D69E2E">€</text>
</g>
<!-- bankamatik -->
<rect x="268" y="796" width="12" height="16" rx="2" fill={t.lampPole}/><rect x="270" y="799" width="8" height="5" fill={t.window} class="glow"/>

<!-- Sağlık merkezi + eczane -->
<g>
  <rect x="254" y="656" width="110" height="56" rx="5" fill={t.wall}/>
  <rect x="250" y="650" width="118" height="10" rx="3" fill={t.col}/>
  <rect x="264" y="670" width="13" height="13" rx="2" fill={t.window} class="glow"/><rect x="284" y="670" width="13" height="13" rx="2" fill={t.window} class="glow"/>
  <rect x="336" y="670" width="13" height="13" rx="2" fill={t.window} class="glow"/>
  <rect x="300" y="690" width="22" height="22" rx="2" fill={t.col}/>
  <rect x="304" y="663" width="14" height="22" rx="2" fill="#27AE60"/>
  <path d="M311 667 V681 M304 674 H318" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" transform="translate(0 0)"/>
</g>

<!-- NEHİR (Douro) ve köprü -->
<rect x="0" y="608" width="390" height="40" fill={t.river}/>
<path d="M20 620 q10 -4 20 0 t20 0 M120 636 q10 -4 20 0 t20 0 M300 624 q10 -4 20 0 t20 0" fill="none" stroke={t.riverShine} stroke-width="2" stroke-linecap="round"/>
<!-- yolun nehri geçtiği taş köprü -->
<defs><clipPath id="riverband"><rect x="0" y="602" width="390" height="52"/></clipPath></defs>
<g clip-path="url(#riverband)">
  <path d="M136 690 C 136 640, 242 630, 242 580" fill="none" stroke={t.lampPole} stroke-width="38" stroke-linecap="butt"/>
  <path d="M136 690 C 136 640, 242 630, 242 580" fill="none" stroke={t.pathEdge} stroke-width="32"/>
  <path d="M136 690 C 136 640, 242 630, 242 580" fill="none" stroke={t.path} stroke-width="22"/>
</g>
<!-- demir kemerli köprü -->
<path d="M282 648 Q336 578 390 648" fill="none" stroke={t.lampPole} stroke-width="4"/>
<line x1="282" y1="604" x2="390" y2="604" stroke={t.lampPole} stroke-width="4"/>
{#each [296, 310, 324, 338, 352, 366, 380] as x}<line x1={x} y1="604" x2={x} y2={648 - Math.max(0, 40 - Math.abs(x - 336) * 0.9)} stroke={t.lampPole} stroke-width="2"/>{/each}
<!-- rabelo teknesi -->
<g>
  <path d="M28 632 Q60 646 96 632 L90 640 Q60 650 34 640 Z" fill={t.roof}/>
  <rect x="58" y="610" width="3" height="24" fill={t.roof}/><path d="M61 612 L80 630 L61 630 Z" fill="#FFF8EF"/>
</g>

<!-- Pazar: tezgâhlar ve tenteler -->
<g>
  <rect x="20" y="556" width="140" height="42" rx="4" fill={t.wall}/>
  {#each [0, 1, 2, 3, 4, 5, 6] as i}
    <rect x={18 + i * 20.5} y="544" width="20.5" height="14" fill={i % 2 ? '#FFF8EF' : '#EB5757'}/>
  {/each}
  <path d="M18 558 q10 6 20 0 q10 6 20 0 q10 6 20 0 q10 6 20 0 q10 6 20 0 q10 6 20 0 q10 6 22 0" fill="none" stroke="#C0392B" stroke-width="2"/>
  <rect x="30" y="576" width="26" height="14" rx="2" fill={t.roof}/><circle cx="36" cy="574" r="4" fill="#F2994A"/><circle cx="44" cy="573" r="4" fill="#F2C94C"/><circle cx="51" cy="574" r="4" fill="#F2994A"/>
  <rect x="76" y="576" width="26" height="14" rx="2" fill={t.roof}/><circle cx="82" cy="574" r="4" fill="#EB5757"/><circle cx="90" cy="573" r="4" fill="#6FCF97"/><circle cx="97" cy="574" r="4" fill="#EB5757"/>
  <rect x="122" y="576" width="26" height="14" rx="2" fill={t.roof}/><circle cx="128" cy="574" r="4" fill="#BB6BD9"/><circle cx="136" cy="573" r="4" fill="#6FCF97"/><circle cx="143" cy="574" r="4" fill="#F2C94C"/>
</g>
<!-- sarı tramvay -->
<line x1="268" y1="552" x2="390" y2="552" stroke={t.lampPole} stroke-width="2"/>
<g>
  <rect x="294" y="520" width="78" height="30" rx="8" fill={t.tram}/>
  <rect x="300" y="526" width="13" height="11" rx="2" fill={t.window} class="glow"/><rect x="318" y="526" width="13" height="11" rx="2" fill={t.window} class="glow"/>
  <rect x="336" y="526" width="13" height="11" rx="2" fill={t.window} class="glow"/><rect x="354" y="526" width="13" height="11" rx="2" fill={t.window} class="glow"/>
  <line x1="333" y1="520" x2="340" y2="504" stroke={t.lampPole} stroke-width="2"/>
  <circle cx="306" cy="551" r="3.5" fill="#14182B"/><circle cx="360" cy="551" r="3.5" fill="#14182B"/>
</g>

<!-- Müze: alınlıklı klasik bina -->
<g>
  <rect x="10" y="436" width="100" height="62" rx="3" fill={t.wall}/>
  <path d="M4 438 L60 404 L116 438 Z" fill={t.col}/>
  <circle cx="60" cy="424" r="6" fill={t.window} class="glow"/>
  {#each [20, 36, 52, 68, 84, 98] as x}<rect {x} y="446" width="6" height="52" fill={t.col}/>{/each}
  <rect x="4" y="496" width="112" height="6" fill={t.col}/>
</g>
<!-- heykel -->
<rect x="122" y="420" width="12" height="20" rx="2" fill={t.col}/><circle cx="128" cy="412" r="6" fill={t.lampPole}/>

<!-- Belediye: saat kulesi + bayrak -->
<g>
  <rect x="40" y="300" width="120" height="70" rx="4" fill={t.wall}/>
  <path d="M34 302 L100 282 L166 302 Z" fill={t.terracotta}/>
  <rect x="56" y="242" width="24" height="60" fill={t.wall}/>
  <path d="M52 244 L68 220 L84 244 Z" fill={t.terracotta}/>
  <circle cx="68" cy="260" r="8" fill={t.pondShine} stroke={t.roof} stroke-width="2"/>
  <path d="M68 255 V260 H72" fill="none" stroke={t.roof} stroke-width="1.6" stroke-linecap="round"/>
  <line x1="68" y1="220" x2="68" y2="204" stroke={t.lampPole} stroke-width="2"/><path d="M68 204 L82 209 L68 214 Z" fill="#27AE60"/>
  {#each [90, 112, 130, 146] as x}<rect {x} y="316" width="11" height="15" rx="2" fill={t.window} class="glow"/>{/each}
  <rect x="94" y="340" width="20" height="30" rx="2" fill={t.col}/>
  <rect x="34" y="368" width="132" height="5" fill={t.col}/>
</g>

<!-- Kongre merkezi: modern cam bina -->
<g>
  <path d="M204 208 V140 Q288 104 372 140 V208 Z" fill={t.glass}/>
  {#each [222, 242, 262, 282, 302, 322, 342] as x}<line x1={x} y1={x < 288 ? 128 - (x - 204) * 0.2 : 112 + (x - 288) * 0.25} x2={x} y2="208" stroke={t.wall} stroke-width="2" opacity="0.7"/>{/each}
  {#each [152, 172, 192] as y}<line x1="204" y1={y} x2="372" y2={y} stroke={t.wall} stroke-width="2" opacity="0.7"/>{/each}
  <rect x="272" y="186" width="32" height="22" rx="2" fill={t.window} class="glow"/>
  <rect x="198" y="206" width="180" height="6" rx="2" fill={t.col}/>
</g>
<!-- bayraklar -->
{#each [[214, '#EB5757'], [232, '#2F80ED'], [250, '#F2C94C']] as [x, c]}
  <line x1={x} y1="88" x2={x} y2="122" stroke={t.lampPole} stroke-width="2"/><path d="M{x} 88 L{x + 12} 92 L{x} 96 Z" fill={c}/>
{/each}

<!-- ağaçlar (saksılı) -->
{#each [[370, 880], [24, 800], [370, 700], [22, 690], [180, 560], [360, 470], [360, 380], [24, 360], [350, 260], [40, 60], [330, 40]] as [x, y]}
  <rect x={x - 7} y={y + 8} width="14" height="8" rx="2" fill={t.roof}/>
  <circle cx={x} cy={y} r="12" fill={t.tree}/><circle cx={x + 5} cy={y - 4} r="7" fill={t.tree2}/>
{/each}
<!-- sokak lambaları -->
{#each [[110, 960], [196, 836], [290, 720], [204, 512], [214, 410], [22, 214]] as [x, y]}
  <rect x={x - 1.5} {y} width="3" height="28" fill={t.lampPole}/><circle cx={x} cy={y - 2} r="7" fill={t.lamp} class="glow"/>
{/each}
<!-- banklar -->
<rect x="290" y="876" width="34" height="6" rx="3" fill={t.roof}/><rect x="294" y="882" width="3" height="8" fill={t.roof}/><rect x="317" y="882" width="3" height="8" fill={t.roof}/>
<rect x="40" y="740" width="34" height="6" rx="3" fill={t.roof}/><rect x="44" y="746" width="3" height="8" fill={t.roof}/><rect x="67" y="746" width="3" height="8" fill={t.roof}/>
<!-- güvercinler -->
{#each [[300, 840], [310, 846], [60, 720], [320, 360], [70, 130]] as [x, y]}
  <ellipse cx={x} cy={y} rx="5" ry="3.5" fill={t.lampPole}/><circle cx={x + 4} cy={y - 3} r="2.4" fill={t.lampPole}/>
{/each}
<!-- martılar -->
<path d="M150 600 q5 -5 10 0 q5 -5 10 0 M330 580 q4 -4 8 0 q4 -4 8 0 M60 590 q4 -4 8 0 q4 -4 8 0" fill="none" stroke={t.muted} stroke-width="2" stroke-linecap="round"/>
