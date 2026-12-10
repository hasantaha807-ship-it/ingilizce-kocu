<script>
  import { regions } from './lib/data/regions.js'
  import { game, setDark, dueWords, finishSession, activeRegionIndex } from './lib/game.svelte.js'
  import { light, night } from './lib/theme.js'
  import CampusMap from './lib/Map.svelte'
  import Flashcards from './lib/Flashcards.svelte'
  import GapHunt from './lib/GapHunt.svelte'
  import Result from './lib/Result.svelte'
  import Stories from './lib/Stories.svelte'
  import Album from './lib/Album.svelte'
  import Profile from './lib/Profile.svelte'
  import Nav from './lib/Nav.svelte'
  import StopSheet from './lib/StopSheet.svelte'

  let screen = $state('tabs')  // 'tabs' | 'play' | 'result'
  let tab = $state('map')      // 'map' | 'stories' | 'album' | 'profile'
  let session = $state(null)   // { kind: 'cards'|'gap', stopId, words, title }
  let result = $state(null)
  let sheetStop = $state(null)
  let storyId = $state(null)
  let ri = $state(activeRegionIndex())   // haritada gösterilen bölge

  let t = $derived(game.dark ? night : light)

  $effect(() => {
    document.body.style.setProperty('--outer', t.outer)
    document.body.style.setProperty('--ink', t.ink)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.bg)
  })

  function play(kind, stop) {
    session = { kind, stopId: stop.id, words: stop.words, title: stop.name }
    screen = 'play'
  }
  function tapStop(i) {
    const s = regions[ri].stops[i]
    if (game.doneStops.includes(s.id)) sheetStop = s
    else play('cards', s)   // yeni durak: önce kelimeleri kartlarla öğren
  }
  function pick(what) {
    const s = sheetStop
    sheetStop = null
    if (what === 'story') { storyId = s.id; tab = 'stories' }
    else play(what, s)
  }
  function startReview() {
    const words = dueWords().slice(0, 20)
    if (!words.length) return
    session = { kind: 'cards', stopId: null, words, title: 'Tekrar' }
    screen = 'play'
  }
  function done(stats) {
    const wasNew = session.stopId && !game.doneStops.includes(session.stopId)
    const r = finishSession({ stopId: session.kind === 'cards' ? session.stopId : null, ...stats })
    const heading = session.kind === 'gap' ? 'Av tamam!' : wasNew ? 'Durak tamam!' : 'Tekrar tamam!'
    const kind = session.kind === 'gap' ? 'Boşluk Avı' : 'Hafıza Kartları'
    result = { ...r, heading, title: `${kind} · ${session.title}` }
    screen = 'result'
  }
  function nav(id) {
    if (id === 'stories') storyId = null
    tab = id
  }
</script>

{#if screen === 'tabs'}
  <div class="shell" style:background={t.bg}>
    {#if tab === 'map'}
      <CampusMap {t} {ri} onRegion={(n) => (ri = n)} onStart={tapStop} onReview={startReview} onToggleTheme={() => setDark(!game.dark)} />
    {:else if tab === 'stories'}
      {#key storyId}
        <Stories {t} initial={storyId} />
      {/key}
    {:else if tab === 'album'}
      <Album {t} />
    {:else}
      <Profile {t} />
    {/if}
    <Nav {t} {tab} onNav={nav} />
  </div>
  <StopSheet {t} stop={sheetStop} onPick={pick} onClose={() => (sheetStop = null)} />
{:else if screen === 'play'}
  {#key session}
    {#if session.kind === 'gap'}
      <GapHunt {t} words={session.words} title={session.title} onExit={() => (screen = 'tabs')} onDone={done} />
    {:else}
      <Flashcards {t} words={session.words} title={session.title} onExit={() => (screen = 'tabs')} onDone={done} />
    {/if}
  {/key}
{:else}
  <Result {result} onBack={() => { screen = 'tabs'; tab = 'map'; ri = activeRegionIndex() }} />
{/if}

<style>
  .shell{width:100%;max-width:430px;height:100dvh;display:flex;flex-direction:column;overflow:hidden}
</style>
