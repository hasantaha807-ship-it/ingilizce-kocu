<script>
  import { allStories as stories } from './data/regions.js'
  import { game } from './game.svelte.js'
  import { dersler } from './data/dilbilgisi.js'
  let { t, stop, bossReady = false, onPick, onClose } = $props()
</script>

{#if stop}
  <button class="scrim" aria-label="Kapat" onclick={onClose}></button>
  <div class="sheet" role="dialog" aria-label={stop.name} style:background={t.surface} style:border-color={t.border} style:color={t.ink}>
    <div class="grab" style:background={t.border}></div>
    <div class="k" style:color={t.accentText}>DURAK</div>
    <div class="name display">{stop.name}</div>
    <div class="sub" style:color={t.muted}>{stop.words.length} kelime · bir etkinlik seç</div>

    {#if bossReady}
      <button class="act boss" style:background={t.bg} style:border-color="#F2C94C" onclick={() => onPick('boss')}>
        <span class="ic" style:background="#F2C94C">👑</span>
        <span class="tx"><b>Bölge Finali</b><small style:color={t.muted}>3 can, 15 karışık soru · kazanınca kupa</small></span>
      </button>
    {/if}
    {#if dersler[stop.id]}
      <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('grammar')}>
        <span class="ic" style:background="#7C6BD6">📐</span>
        <span class="tx"><b>Dilbilgisi: {dersler[stop.id].title}</b><small style:color={t.muted}>{game.grammar[stop.id] ? `En iyi ${game.grammar[stop.id].best}/${game.grammar[stop.id].total} · tekrar çalış` : 'Henüz çalışılmadı'}</small></span>
      </button>
    {/if}
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('gap')}>
      <span class="ic" style:background="#FF7A45">__</span>
      <span class="tx"><b>Boşluk Avı</b><small style:color={t.muted}>Cümledeki eksik kelimeyi yaz</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('match')}>
      <span class="ic" style:background="#F2C94C">⚡</span>
      <span class="tx"><b>Eşleştirme Yarışı</b><small style:color={t.muted}>60 saniyede kaç çift bulabilirsin?</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('listen')}>
      <span class="ic" style:background="#FF7A45">🎧</span>
      <span class="tx"><b>Dinle ve Yakala</b><small style:color={t.muted}>Dinle ve diz ya da gölge okuma</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('cards')}>
      <span class="ic" style:background="#2F80ED">⇄</span>
      <span class="tx"><b>Hafıza Kartları</b><small style:color={t.muted}>Kelimeleri hızlıca tekrar et</small></span>
    </button>
    <button class="act" style:background={t.bg} style:border-color={t.border} onclick={() => onPick('story')}>
      <span class="ic" style:background="#7C6BD6">❝</span>
      <span class="tx"><b>Hikâye: {stories[stop.id].title}</b><small style:color={t.muted}>{game.storiesRead[stop.id] ? 'Okundu ✓' : 'Henüz okunmadı'}</small></span>
    </button>
  </div>
{/if}

<style>
  .scrim{position:fixed;inset:0;background:rgba(5,8,20,.5);border:none;z-index:20;cursor:default}
  .sheet{position:fixed;left:50%;bottom:0;transform:translateX(-50%);width:100%;max-width:430px;border:2px solid;border-bottom:none;border-radius:24px 24px 0 0;padding:10px 18px max(20px, env(safe-area-inset-bottom));z-index:21;animation:up .25s ease-out;max-height:88dvh;overflow-y:auto}
  @keyframes up{from{transform:translate(-50%,40%);opacity:0}to{transform:translate(-50%,0);opacity:1}}
  .grab{width:44px;height:5px;border-radius:3px;margin:0 auto 12px}
  .k{font-size:12px;font-weight:800;letter-spacing:.08em}
  .name{font-size:28px;font-weight:800;line-height:1.1}
  .sub{font-size:13px;margin-bottom:12px}
  .act{width:100%;display:flex;align-items:center;gap:12px;border:2px solid;border-radius:16px;padding:12px;margin-bottom:8px;text-align:left}
  .ic{width:42px;height:42px;border-radius:12px;color:#14182B;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .tx{display:flex;flex-direction:column}
  .tx b{font-size:15px}
  .tx small{font-size:13px}
</style>
