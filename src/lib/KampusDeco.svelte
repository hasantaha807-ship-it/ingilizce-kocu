<svelte:options namespace="svg" />

<script>
  let { t } = $props()
</script>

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
