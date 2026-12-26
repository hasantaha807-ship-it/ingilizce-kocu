<script>
  import { regions } from './lib/data/regions.js'
  import { game, setDark, dueWords, finishSession, finishMatch, finishSprint, finishBoss, finishGrammar, activeRegionIndex, todayXp, pickErrors, sprintCount, regionDone } from './lib/game.svelte.js'
  import { allWords } from './lib/data/regions.js'
  import { light, night } from './lib/theme.js'
  import CampusMap from './lib/Map.svelte'
  import Flashcards from './lib/Flashcards.svelte'
  import GapHunt from './lib/GapHunt.svelte'
  import MatchRush from './lib/MatchRush.svelte'
  import ErrorHunt from './lib/ErrorHunt.svelte'
  import ListenCatch from './lib/ListenCatch.svelte'
  import GamesSheet from './lib/GamesSheet.svelte'
  import ReadingSprint from './lib/ReadingSprint.svelte'
  import BossBattle from './lib/BossBattle.svelte'
  import Puzzle from './lib/Puzzle.svelte'
  import Workshop from './lib/Workshop.svelte'
  import Adventure from './lib/Adventure.svelte'
  import LevelTest from './lib/LevelTest.svelte'
  import GrammarLesson from './lib/GrammarLesson.svelte'
  import { dersler } from './lib/data/dilbilgisi.js'
  import { hatalar } from './lib/data/hatalar.js'
  import { sentencePool } from './lib/sentences.js'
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
  let gamesOpen = $state(false)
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
    else if (dersler[s.id] && !game.grammar[s.id]) play('grammar', s)   // Liman: önce dilbilgisi dersi
    else play('cards', s)   // yeni durak: kelimeleri kartlarla öğren
  }
  function pick(what) {
    const s = sheetStop
    sheetStop = null
    if (what === 'story') { storyId = s.id; tab = 'stories' }
    else if (what === 'boss') startBoss(regions[ri])
    else if (what === 'listen') {
      session = { kind: 'listen', mode: null, stopId: null, pool: sentencePool([s]), title: s.name }
      screen = 'play'
    }
    else play(what, s)
  }
  // ⚡ Oyunlar menüsü
  function learnedStops() {
    const done = regions.flatMap(r => r.stops).filter(s => game.doneStops.includes(s.id))
    return done.length ? done : [regions[ri].stops[0]]
  }
  // Okuma Sprinti: en az denenmiş, bitirilmiş bir durağın hikâyesi (önce bulunduğun bölge)
  function startSprint(storyId) {
    if (!storyId) {
      const cur = regions[ri].stops.filter(s => game.doneStops.includes(s.id))
      const pool = cur.length ? cur : learnedStops()
      storyId = [...pool].sort((a, b) => sprintCount(a.id) - sprintCount(b.id) || Math.random() - 0.5)[0].id
    }
    session = { kind: 'sprint', storyId, stopId: null, title: 'Okuma Sprinti' }
    screen = 'play'
  }
  function startLevel() {
    session = { kind: 'level', stopId: null, title: 'Seviye testi' }
    screen = 'play'
  }
  function startBoss(r) {
    session = { kind: 'boss', region: r, stopId: null, title: r.name }
    screen = 'play'
  }
  function pickGame(what) {
    gamesOpen = false
    if (what === 'match') return startQuick()
    if (what === 'sprint') return startSprint()
    if (what === 'level') return startLevel()
    if (['workshop','review'].includes(what)) { session = { kind: what }; screen = 'play'; return }
    if (what === 'adventure') { session = { kind: what }; screen = 'play'; return }
    if (what === 'puzzle') { session = { kind: 'puzzle', stopId: null, title: 'Günün Bulmacası' }; screen = 'play'; return }
    if (what === 'errors') {
      session = { kind: 'errors', stopId: null, items: pickErrors(hatalar, 8), title: 'Sık yapılan hatalar' }
    } else {
      session = { kind: 'listen', mode: what === 'shadow' ? 'shadow' : 'order', stopId: null, pool: sentencePool(learnedStops()), title: 'Öğrendiklerin' }
    }
    screen = 'play'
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
  function goalJustDone(before) {
    return before < game.dailyGoal && todayXp() >= game.dailyGoal
  }
  function doneSprint(stats) {
    const before = todayXp()
    const r = finishSprint(stats)
    const diff = r.prev ? stats.wpm - r.prev.wpm : null
    result = {
      xp: r.xp, gold: r.gold,
      heading: r.record ? 'Yeni okuma rekoru!' : 'Sprint tamam!',
      title: `Okuma Sprinti · ${stats.score}/3 doğru`,
      stat: { value: stats.wpm, label: 'kelime/dk' },
      note: !r.valid ? 'Bu hızda okumak mümkün değil; metni gerçekten okumadan geçtin gibi görünüyor. Bu deneme rekora sayılmadı.'
        : `Anlayarak okuma hızın ${r.eff} k/dk (hız × doğru oranı).` + (diff !== null ? ` Bu hikâyede geçen sefere göre ${diff >= 0 ? '+' : ''}${diff} k/dk.` : '') + (stats.score < 2 ? ' Biraz yavaşlayıp anlamaya odaklan.' : ''),
      goalDone: goalJustDone(before),
    }
    screen = 'result'
  }
  function doneGrammar(stats) {
    const before = todayXp()
    const wasNew = !game.doneStops.includes(stats.stopId)
    const r = finishGrammar(stats)
    result = {
      xp: r.xp, gold: r.gold,
      heading: stats.correct === stats.total ? 'Kusursuz!' : 'Ders tamam!',
      title: `Dilbilgisi · ${session.title}`,
      stat: { value: `${stats.correct}/${stats.total}`, label: 'ilk denemede' },
      note: wasNew ? 'Şimdi bu durağın 10 kelimesine geç: haritada durağa tekrar dokun. Hikâyede bu dilbilgisi konusunu bolca göreceksin.' : 'Konuyu dilediğin zaman durak menüsünden tekrar çalışabilirsin.',
      goalDone: goalJustDone(before),
    }
    screen = 'result'
  }
  function doneBoss(stats) {
    const before = todayXp()
    const r = finishBoss(stats)
    result = {
      xp: r.xp, gold: r.gold,
      heading: stats.won ? (r.first ? '🏆 Bölge fethedildi!' : 'Yine kazandın!') : 'Canavar bu sefer kazandı',
      title: `Bölge Finali · ${session.title}`,
      stat: { value: `${stats.correct}/${stats.total}`, label: 'isabet' },
      note: stats.won ? (r.first ? 'Kupan Profil’e eklendi. +100 altın!' : `${stats.hearts} canla bitirdin.`) : 'Takıldığın kelimeler "Tekrar zamanı"na eklendi. Onları çalışıp tekrar dene!',
      goalDone: goalJustDone(before),
    }
    screen = 'result'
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
    const NAMES = { gap: 'Boşluk Avı', errors: 'Hata Avı', listen: 'Dinle ve Yakala', cards: 'Hafıza Kartları' }
    const HEAD = { gap: 'Av tamam!', errors: 'Bug avı bitti!', listen: 'Kulakların ısındı!' }
    const heading = HEAD[session.kind] ?? (wasNew ? 'Durak tamam!' : 'Tekrar tamam!')
    const kind = NAMES[session.kind]
    const NOTES = {
      errors: 'Takıldığın hata kalıplarını birkaç gün sonra yeniden soracağım.',
      listen: (stats.mode ?? session.mode) === 'shadow' ? 'Gölge okumayı her gün birkaç cümle yapmak, telaffuzu en hızlı düzeltir.' : 'Dinlemeyi her gün biraz yapmak, bir kerede çok yapmaktan daha etkili.',
    }
    const stat = session.kind === 'listen' && (stats.mode ?? session.mode) === 'shadow' ? { value: `${stats.correct}/${stats.total}`, label: 'benzer' } : undefined
    result = { ...r, heading, title: `${kind} · ${session.title}`, note: NOTES[session.kind], stat, goalDone: before < game.dailyGoal && todayXp() >= game.dailyGoal }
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
      <CampusMap {t} {ri} onBoss={startBoss} onRegion={(n) => (ri = n)} onStart={tapStop} onReview={startReview} onQuick={() => (gamesOpen = true)} onToggleTheme={() => setDark(!game.dark)} />
    {:else if tab === 'stories'}
      {#key storyId}
        <Stories {t} initial={storyId} onSprint={(id) => startSprint(id)} />
      {/key}
    {:else if tab === 'album'}
      <Album {t} />
    {:else}
      <Profile {t} onLevelTest={startLevel} />
    {/if}
    <Nav {t} {tab} onNav={nav} />
  </div>
  <StopSheet {t} stop={sheetStop} bossReady={!!sheetStop?.final && regionDone(regions[ri])} onPick={pick} onClose={() => (sheetStop = null)} />
  <GamesSheet {t} open={gamesOpen} onPick={pickGame} onClose={() => (gamesOpen = false)} />
{:else if screen === 'play'}
  {#key session}
    {#if session.kind === 'grammar'}
      <GrammarLesson {t} stopId={session.stopId} title={session.title} onExit={() => (screen = 'tabs')} onDone={doneGrammar} />
    {:else if session.kind === 'level'}
      <LevelTest {t} onExit={() => { screen = 'tabs' }} />
    {:else if session.kind === 'workshop' || session.kind === 'review'}
      <Workshop {t} review={session.kind === 'review'} onExit={() => (screen = 'tabs')} />
    {:else if session.kind === 'adventure'}
      <Adventure {t} onExit={() => (screen = 'tabs')} />
    {:else if session.kind === 'puzzle'}
      <Puzzle {t} onExit={() => (screen = 'tabs')} />
    {:else if session.kind === 'sprint'}
      <ReadingSprint {t} storyId={session.storyId} onExit={() => (screen = 'tabs')} onDone={doneSprint} />
    {:else if session.kind === 'boss'}
      <BossBattle {t} region={session.region} onExit={() => (screen = 'tabs')} onDone={doneBoss} />
    {:else if session.kind === 'errors'}
      <ErrorHunt {t} items={session.items} onExit={() => (screen = 'tabs')} onDone={done} />
    {:else if session.kind === 'listen'}
      <ListenCatch {t} pool={session.pool} title={session.title} mode={session.mode} onExit={() => (screen = 'tabs')} onDone={done} />
    {:else if session.kind === 'match'}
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
