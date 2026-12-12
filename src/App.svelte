<script>
  import { regions } from './lib/data/regions.js'
  import { game, setDark, dueWords, finishSession, finishMatch, activeRegionIndex, todayXp } from './lib/game.svelte.js'
  import { allWords } from './lib/data/regions.js'
  import { light, night } from './lib/theme.js'
  import CampusMap from './lib/Map.svelte'
  import Flashcards from './lib/Flashcards.svelte'
  import GapHunt from './lib/GapHunt.svelte'
  import MatchRush from './lib/MatchRush.svelte'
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
  // Hızlı tur: öğrendiğin kelimelerle Eşleştirme Yarışı
  function startQuick() {
    let pool = [...allWords, ...game.custom].filter(w => game.cards[w.w])
    if (pool.length < 8) pool = regions[ri].stops.filter(s => game.doneStops.includes(s.id)).flatMap(s => s.words)
    if (pool.length < 8) pool = regions[ri].stops[0].words
    session = { kind: 'match', stopId: null, words: pool, title: 'Hızlı tur' }
    screen = 'play'
  }
  function startReview() {
    const words = dueWords().slice(0, 20)
    if (!words.length) return
    session = { kind: 'cards', stopId: null, words, title: 'Tekrar' }
    screen = 'play'
  }
  function doneMatch(stats) {
    const before = todayXp()
    const r = finishMatch(stats)
    result = {
      xp: r.xp, gold: r.gold,
      heading: r.record ? 'Yeni rekor!' : 'Süre doldu!',
      title: `Eşleştirme Yarışı · ${session.title}`,
      stat: { value: stats.matched, label: 'çift' },
      note: r.record ? `Yeni rekorun ${r.best} çift. Bakalım kırabilecek misin?` : `Rekorun ${r.best} çift.`,
      goalDone: before < game.dailyGoal && todayXp() >= game.dailyGoal,
    }
    screen = 'result'
  }
  function done(stats) {
    const before = todayXp()
    const wasNew = session.stopId && !game.doneStops.includes(session.stopId)
    const r = finishSession({ stopId: session.kind === 'cards' ? session.stopId : null, ...stats })
    const heading = session.kind === 'gap' ? 'Av tamam!' : wasNew ? 'Durak tamam!' : 'Tekrar tamam!'
    const kind = session.kind === 'gap' ? 'Boşluk Avı' : 'Hafıza Kartları'
    result = { ...r, heading, title: `${kind} · ${session.title}`, goalDone: before < game.dailyGoal && todayXp() >= game.dailyGoal }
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
      <CampusMap {t} {ri} onRegion={(n) => (ri = n)} onStart={tapStop} onReview={startReview} onQuick={startQuick} onToggleTheme={() => setDark(!game.dark)} />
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
    {#if session.kind === 'match'}
      <MatchRush {t} words={session.words} title={session.title} best={game.matchBest} onExit={() => (screen = 'tabs')} onDone={doneMatch} />
    {:else if session.kind === 'gap'}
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
