<script>
  import { onDestroy, tick } from 'svelte'
  import { scenes, endings } from './data/adventure.js'
  import { game, unlockEnding } from './game.svelte.js'
  import { speak, stopSpeaking } from './speak.js'

  let { t, onExit } = $props()
  let id = $state('station')
  let scene = $derived(scenes[id])
  let ending = $derived(endings[id])
  let history = $state([])
  let earned = $state(false)
  let heading
  const total = Object.keys(endings).length

  onDestroy(stopSpeaking)

  async function go(next) {
    stopSpeaking()
    id = next
    earned = Boolean(endings[next] && unlockEnding(next))
    await tick()
    heading.focus()
    heading.scrollIntoView({ block: 'start' })
  }

  function choose(choice) {
    history.push(choice)
    go(choice[1])
  }
</script>

<section style:background={t.bg} style:color={t.ink} style:--line={t.border} style:--paper={t.surface} style:--hint={t.muted}>
  <header>
    <button class="close" aria-label="Oyundan çık" onclick={onExit}>×</button>
    <b>Hikâyeyi Kurtar</b>
    <span>🏆 {game.endings.length}/{total}</span>
  </header>
  <div class="scroll">
    <div class="banner">
      <div>
        <small>PORTO · {scene ? scene.place : 'FİNAL'}</small>
        <h1 class="display" tabindex="-1" bind:this={heading}>{ending?.title ?? 'Son tren'}</h1>
      </div>
      {#key id}<span class="art" aria-hidden="true">{(scene ?? ending).icon}</span>{/key}
    </div>
    {#key id}
      <article lang="en">
        <button class="listen" aria-label="İngilizce metni dinle" onclick={() => speak(scene ? scene.text + ' ' + scene.line : ending.text, 0.95)}>🔊</button>
        <small>ELİF</small>
        <p>{(scene ?? ending).text}</p>
        {#if scene}<strong>{scene.line}</strong>{/if}
      </article>
      {#if scene}
        <h2>Ne söyleyeceksin?</h2>
        {#each scene.choices as choice, i}
          <button class="choice" onclick={() => choose(choice)}>
            <b>{'ABC'[i]}</b><span lang="en">{choice[0]}</span>
          </button>
        {/each}
      {:else}
        <div class="reward" style:background={t.okBg} style:color={t.ok}>
          {earned ? 'Yeni son keşfettin! +20 XP · +10 altın' : 'Bu sonu daha önce keşfettin.'}
        </div>
        <button class="again" onclick={() => { history = []; go('station') }}>Baştan oyna ↻</button>
        <h2>Seçimlerin hikâyeyi nasıl değiştirdi?</h2>
        {#each history as [answer, , explanation]}
          <div class="note"><b lang="en">{answer}</b><div>{explanation}</div></div>
        {/each}
        <h2>Keşfettiğin sonlar</h2>
        {#each Object.entries(endings) as [key, item]}
          <div class="end">{game.endings.includes(key) ? item.icon + ' ' + item.title : '🔒 Gizli son'}</div>
        {/each}
      {/if}
    {/key}
  </div>
</section>

<style>
  section{display:flex;flex-direction:column;height:100%;min-height:0}
  header{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;border-bottom:1px solid var(--line)}
  .close,.listen{border:0;background:var(--paper);border-radius:14px;width:42px;height:42px;font-size:24px}
  .scroll{overflow:auto;padding:0 18px max(24px,env(safe-area-inset-bottom))}
  .banner{position:relative;display:flex;align-items:center;justify-content:space-between;margin:16px 0 12px;padding:16px 20px;border-radius:22px;background:linear-gradient(120deg,#18234a,#166a76);color:white}
  small{font-size:12px;letter-spacing:1px;font-weight:900}
  .banner small{color:#ffe296}
  h1{font-size:28px;line-height:1.1;margin:4px 0 0;outline:none}
  .art{font-size:52px;animation:pop .35s ease-out}
  article,.choice,.note{background:var(--paper);border:2px solid var(--line);border-radius:18px;padding:16px;font-size:17px;line-height:1.45}
  article small{color:var(--hint)}
  .listen{float:right;background:#ffdf88;font-size:19px;color:#152342;margin-left:8px}
  p{margin:6px 0 12px}
  h2{font-size:16px;margin:18px 0 10px}
  .choice{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin-bottom:10px;padding:12px;font-size:16px;font-weight:700;box-shadow:0 3px var(--line)}
  .choice b{background:#ffdf88;color:#302317;border-radius:10px;padding:6px 11px}
  .choice:active{transform:translateY(3px);box-shadow:none}
  .reward,.again{text-align:center;font-weight:800;padding:12px;border-radius:14px;margin-top:12px}
  .again{background:#ffca54;color:#281b08;width:100%;border:0;font-size:17px}
  .note{margin-bottom:8px;font-size:15px}
  .note div{color:var(--hint);margin-top:5px}
  .end{padding:8px;border-bottom:1px solid var(--line)}
</style>
