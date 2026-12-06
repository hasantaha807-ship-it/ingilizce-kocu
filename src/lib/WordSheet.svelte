<script>
  import { speak } from './speak.js'
  import { mastery } from './game.svelte.js'
  let { t, word, onClose } = $props()
  const TIER = ['Henüz görmedin', 'Bronz', 'Bronz', 'Gümüş', 'Gümüş', 'Altın', 'Altın']
  $effect(() => { if (word) speak(word.w) })
</script>

{#if word}
  <button class="scrim" aria-label="Kapat" onclick={onClose}></button>
  <div class="sheet" role="dialog" aria-label={word.w} style:background={t.surface} style:border-color={t.border} style:color={t.ink}>
    <div class="grab" style:background={t.border}></div>
    <div class="row">
      <div>
        <div class="w display">{word.w}</div>
        <div class="pos" style:color={t.muted}>{word.pos} · {TIER[mastery(word.w)]}</div>
      </div>
      <button class="spk" style:background={t.pillC} onclick={() => speak(word.w)} aria-label="Dinle">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.ink} stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>
      </button>
    </div>
    <div class="tr display" style:color={t.accentText}>{word.tr}</div>
    <button class="ex" style:background={t.bg} onclick={() => speak(word.ex, 0.85)}>
      <span>{word.ex}</span>
      <span class="extr" style:color={t.muted}>{word.exTr}</span>
    </button>
    <button class="close" onclick={onClose}>Tamam</button>
  </div>
{/if}

<style>
  .scrim{position:fixed;inset:0;background:rgba(5,8,20,.5);border:none;z-index:20;cursor:default}
  .sheet{position:fixed;left:50%;bottom:0;transform:translateX(-50%);width:100%;max-width:430px;border:2px solid;border-bottom:none;border-radius:24px 24px 0 0;padding:10px 20px max(20px, env(safe-area-inset-bottom));z-index:21;animation:up .25s ease-out}
  @keyframes up{from{transform:translate(-50%,40%);opacity:0}to{transform:translate(-50%,0);opacity:1}}
  .grab{width:44px;height:5px;border-radius:3px;margin:0 auto 12px}
  .row{display:flex;justify-content:space-between;align-items:center}
  .w{font-size:32px;font-weight:800;line-height:1}
  .pos{font-size:13px;font-weight:700;margin-top:4px}
  .spk{width:48px;height:48px;border-radius:14px;border:none;display:flex;align-items:center;justify-content:center}
  .tr{font-size:26px;font-weight:800;margin:10px 0}
  .ex{width:100%;border:none;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;text-align:left;font-size:16px}
  .extr{font-size:14px}
  .close{margin-top:14px;width:100%;height:52px;border:none;border-radius:16px;background:#FF7A45;color:#14182B;font-weight:800;font-size:16px;box-shadow:0 5px 0 #D9541A}
</style>
