<script>
  import Fox from './Fox.svelte'
  let { result, onBack } = $props()
  let opened = $state(false)
  $effect(() => {
    const id = setTimeout(() => (opened = true), 450)
    return () => clearTimeout(id)
  })
</script>

<div class="screen">
  <div class="kicker">{result.title}</div>
  <h1 class="display">{result.heading}</h1>

  <div class="chest" class:opened>
    <svg width="170" height="150" viewBox="0 0 170 150" aria-hidden="true">
      <ellipse cx="85" cy="138" rx="70" ry="9" fill="#000" opacity=".3"/>
      <rect x="20" y="62" width="130" height="72" rx="10" fill="#B7791F"/>
      <rect x="20" y="62" width="130" height="14" fill="#975A16"/>
      <rect x="74" y="70" width="22" height="26" rx="4" fill="#F2C94C"/>
      <g class="lid"><path d="M20 66 Q85 10 150 66 Z" fill="#D69E2E"/><rect x="20" y="58" width="130" height="10" rx="4" fill="#975A16"/></g>
      {#if opened}
        <circle cx="60" cy="48" r="8" fill="#F2C94C" class="coin"/><circle cx="88" cy="38" r="9" fill="#F2C94C" class="coin"/><circle cx="112" cy="50" r="7" fill="#F2C94C" class="coin"/>
      {/if}
    </svg>
  </div>

  <div class="rewards">
    <div class="rw"><b>+{result.xp}</b><span>XP</span></div>
    <div class="rw"><b>+{result.gold}</b><span>altın</span></div>
    {#if result.stat}
      <div class="rw"><b>{result.stat.value}</b><span>{result.stat.label}</span></div>
    {:else}
      <div class="rw"><b>{result.correct}/{result.total}</b><span>ilk denemede</span></div>
    {/if}
  </div>

  {#if result.goalDone}
    <div class="goal">🎯 Bugünkü hedef tamam! Günlük sandığın haritada seni bekliyor.</div>
  {/if}
  {#if result.unlocked}
    <div class="unlock">Yeni durak açıldı: <b>{result.unlocked}</b></div>
  {/if}

  <div class="foxline"><Fox size={52} /><span>{result.note ?? 'Bu kelimeleri birkaç gün sonra tekrar soracağım.'}</span></div>

  <button class="btn" onclick={onBack}>Haritaya dön</button>
</div>

<style>
  .screen{width:100%;max-width:430px;height:100dvh;background:#11152A;color:#F3EEE6;display:flex;flex-direction:column;align-items:center;padding:max(40px, env(safe-area-inset-top)) 22px max(20px, env(safe-area-inset-bottom));text-align:center}
  .kicker{font-size:12px;font-weight:800;letter-spacing:.08em;color:#FF9466;text-transform:uppercase}
  h1{font-size:36px;margin:4px 0 10px}
  .chest{margin:10px 0 6px}
  .lid{transform-origin:85px 62px;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
  .opened .lid{transform:translateY(-18px) rotate(-14deg)}
  .coin{animation:pop .5s ease-out}
  .rewards{display:flex;gap:10px;width:100%;margin-top:8px}
  .rw{flex:1;background:#1B2038;border:2px solid #2E3456;border-radius:16px;padding:12px 6px;display:flex;flex-direction:column;animation:pop .45s ease-out both}
  .rw b{font-size:24px;font-family:'Baloo 2',sans-serif;color:#F2C94C}
  .rw span{font-size:12px;color:#A9ADC2;font-weight:700}
  .goal{margin-top:16px;background:#3A3218;color:#F2C94C;border-radius:14px;padding:10px 14px;font-weight:700;animation:pop .4s ease-out}
  .unlock{margin-top:16px;background:#173A28;color:#4ADE80;border-radius:14px;padding:10px 14px;font-weight:700}
  .foxline{display:flex;align-items:center;gap:10px;margin-top:auto;text-align:left;color:#A9ADC2;font-size:14px}
  .btn{margin-top:16px;width:100%;height:56px;border:none;border-radius:16px;background:#FF7A45;color:#14182B;font-weight:800;font-size:17px;box-shadow:0 5px 0 #D9541A}
</style>
