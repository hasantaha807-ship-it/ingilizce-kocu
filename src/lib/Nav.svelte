<script>
  import { needBackup } from './game.svelte.js'
  let { t, tab, onNav } = $props()
  const TABS = [
    { id: 'map', label: 'Harita', icon: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>' },
    { id: 'stories', label: 'Hikâyeler', icon: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h6"/>' },
    { id: 'album', label: 'Albüm', icon: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>' },
    { id: 'profile', label: 'Profil', icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>' },
  ]
</script>

<nav style:background={t.nav} style:border-color={t.border}>
  {#each TABS as x}
    <button class="tab" style:color={tab === x.id ? t.active : t.muted} aria-current={tab === x.id ? 'page' : undefined} onclick={() => onNav(x.id)}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{@html x.icon}</svg>
      <span style:font-weight={tab === x.id ? 800 : 700}>{x.label}</span>
      {#if x.id === 'profile' && needBackup()}<span class="dot" aria-label="Yedek almanın zamanı geldi"></span>{/if}
    </button>
  {/each}
</nav>

<style>
  nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid;padding:8px 8px max(14px, env(safe-area-inset-bottom));flex-shrink:0}
  .tab{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0;font-size:12px;background:none;border:none}
  .dot{position:absolute;top:4px;right:calc(50% - 18px);width:9px;height:9px;border-radius:50%;background:#EB5757}
</style>
