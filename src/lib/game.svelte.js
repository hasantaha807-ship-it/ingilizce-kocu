// Uygulamanın tüm ilerlemesi burada. Tarayıcıda (localStorage) saklanır.
import { regions, allWords, regionOfStop } from './data/regions.js'

const KEY = 'ikSave1'
// Leitner kutuları → kaç gün sonra tekrar sorulacak
const INTERVALS = [0, 1, 3, 7, 16, 35, 80]
const DAY = 86400000

function today() {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
}
function weekStart() {
  const d = new Date(today())
  const dow = (d.getDay() + 6) % 7 // pazartesi = 0
  return d.getTime() - dow * DAY
}

function fresh() {
  return {
    dark: window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true,
    gold: 0,
    xp: 0,
    streak: 0,
    lastDay: 0,
    week: { start: weekStart(), seconds: 0 },
    weekGoalMin: 90,
    doneStops: [],        // tamamlanan durak id'leri
    cards: {},            // kelime → { box, due, seen, wrong }
    storiesRead: {},      // durak id → true (soru doğru cevaplandı)
    custom: [],           // hikâyeden desteye eklenen kendi kelimelerin
    ttsRate: 1,           // hikâye okuma hızı
    dailyGoal: 50,        // günlük XP hedefi
    todayXp: { day: 0, xp: 0 },
    chestDay: 0,          // günlük sandığın açıldığı gün
    shields: 0,           // seri koruyucu sayısı (en fazla 2)
    shieldUsedDay: 0,     // en son koruyucunun devreye girdiği gün
    lastBackup: 0,        // son yedek alma zamanı
    matchBest: 0,         // Eşleştirme Yarışı rekoru
    reviews: {},
    endings: [],          // Hikâyeyi Kurtar: keşfedilen sonlar
    notify: false,        // bildirim kuruldu mu
    errBox: {},           // Hata Avı: id → { box, due }
    sprints: {},          // Okuma Sprinti: hikâye id → [{ wpm, score, at }] (son 5)
    bossWins: {},         // Bölge Finali: bölge id → { wins, best, at }
    puzzle: { day: 0, guesses: [], hint: false, done: false, won: false },   // Günün Bulmacası
    grammar: {},          // Dilbilgisi dersleri: durak id → { best, last, at }
    levelTests: [],       // Seviye testi: [{ at, skills: { vocab, grammar, reading, listening }, overall }]
    puzzleStats: { played: 0, won: 0, streak: 0, best: 0, last: 0, dist: [0, 0, 0, 0, 0, 0] },
  }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...fresh(), ...JSON.parse(raw) }
  } catch (e) {}
  return fresh()
}

export const game = $state(load())

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(game)) } catch (e) {}
  writeMeta()
}

// Bildirimi hazırlayan service worker'ın okuyacağı küçük özet
function writeMeta() {
  if (typeof caches === 'undefined') return
  const meta = {
    day: today(),
    streak: streakNow(),
    shields: game.shields,
    due: dueWords().length,
    goal: game.dailyGoal,
    todayXp: game.todayXp.day === today() ? game.todayXp.xp : 0,
  }
  caches.open('ik-meta')
    .then(c => c.put('meta.json', new Response(JSON.stringify(meta), { headers: { 'Content-Type': 'application/json' } })))
    .catch(() => {})
}

// ---- gün, seri, günlük hedef ----
const dayDiff = (a, b) => Math.round((a - b) / DAY)
export { today }

// Ekranda gösterilecek seri: kaçırılan günleri koruyucular karşılıyorsa seri sürer
export function streakNow() {
  if (!game.lastDay) return 0
  const gap = dayDiff(today(), game.lastDay)
  if (gap <= 1) return game.streak
  return game.shields >= gap - 1 ? game.streak : 0
}
// Bugün bir şey yapıldı: seriyi güncelle
function touchDay() {
  const t = today()
  if (game.lastDay === t) return
  if (!game.lastDay) game.streak = 1
  else {
    const missed = dayDiff(t, game.lastDay) - 1
    if (missed <= 0) game.streak += 1
    else if (game.shields >= missed) {
      game.shields -= missed
      game.shieldUsedDay = t
      game.streak += 1
    } else game.streak = 1
  }
  game.lastDay = t
}
export function addXp(n) {
  const t = today()
  if (game.todayXp.day !== t) game.todayXp = { day: t, xp: 0 }
  game.todayXp.xp += n
  game.xp += n
  touchDay()
}
export function todayXp() {
  return game.todayXp.day === today() ? game.todayXp.xp : 0
}
export function chestReady() {
  return todayXp() >= game.dailyGoal && game.chestDay !== today()
}
export function openChest() {
  if (!chestReady()) return null
  game.chestDay = today()
  const gold = 20 + Math.floor(Math.random() * 21)
  game.gold += gold
  save()
  return gold
}
export const SHIELD_PRICE = 60
export const SHIELD_MAX = 2
export function buyShield() {
  if (game.gold < SHIELD_PRICE || game.shields >= SHIELD_MAX) return false
  game.gold -= SHIELD_PRICE
  game.shields += 1
  save()
  return true
}
export function backupAgeDays() {
  return game.lastBackup ? dayDiff(today(), new Date(game.lastBackup).setHours(0, 0, 0, 0)) : null
}
export function needBackup() {
  const age = backupAgeDays()
  return game.doneStops.length > 0 && (age === null || age >= 7)
}

export function setDark(v) {
  game.dark = v
  save()
}

// ---- bölge ve durak durumu ----
export function regionDone(r) {
  return r.stops.every(s => game.doneStops.includes(s.id))
}
export function regionUnlocked(ri) {
  return ri === 0 || regionDone(regions[ri - 1])
}
// Açık bölgelerden ilk bitmemiş olan (hepsi bittiyse sonuncu açık bölge)
export function activeRegionIndex() {
  let last = 0
  for (let i = 0; i < regions.length; i++) {
    if (!regionUnlocked(i)) break
    last = i
    if (!regionDone(regions[i])) return i
  }
  return last
}
export function currentIndex(r = regions[0]) {
  const i = r.stops.findIndex(s => !game.doneStops.includes(s.id))
  return i === -1 ? r.stops.length : i
}
export function stopState(r, i) {
  const s = r.stops[i]
  if (game.doneStops.includes(s.id)) return 'done'
  const ri = regions.indexOf(r)
  if (!regionUnlocked(ri)) return 'locked'
  return i === currentIndex(r) ? 'current' : 'locked'
}

// ---- tekrar (aralıklı tekrar) ----
export function dueWords() {
  const now = Date.now()
  const all = [...allWords, ...game.custom]
  return all.filter(w => {
    const c = game.cards[w.w]
    return c && c.box > 0 && c.due <= now
  })
}

// rating: 0 = bilmiyordum, 1 = zorlandım, 2 = bildim
export function rate(word, rating) {
  const c = game.cards[word] ?? { box: 0, due: 0, seen: 0, wrong: 0 }
  c.seen++
  if (rating === 0) { c.box = 1; c.wrong++ }
  else if (rating === 1) { c.box = Math.max(1, c.box) }
  else { c.box = Math.min(INTERVALS.length - 1, c.box + 1) }
  c.due = today() + INTERVALS[c.box] * DAY
  game.cards[word] = c
}

export function mastery(word) {
  return game.cards[word]?.box ?? 0
}

// ---- oturum bitince ----
export function finishSession({ stopId, seconds, correct, total }) {
  if (game.week.start !== weekStart()) game.week = { start: weekStart(), seconds: 0 }
  game.week.seconds += seconds

  const xp = correct * 10
  let gold = 5 + correct * 2
  let unlocked = null
  if (stopId && !game.doneStops.includes(stopId)) {
    game.doneStops.push(stopId)
    gold += 20
    const r = regionOfStop(stopId)
    const next = r.stops[currentIndex(r)]
    if (next) unlocked = next.name
    else {
      const nr = regions[regions.indexOf(r) + 1]
      unlocked = nr ? `Yeni bölge: ${nr.name}` : null
    }
  }
  addXp(xp)
  game.gold += gold
  save()
  return { xp, gold, unlocked, correct, total }
}

export function resetAll() {
  Object.assign(game, fresh())
  save()
}

export function unlockEnding(id) {
  if (game.endings.includes(id)) return false
  game.endings.push(id)
  addXp(20)
  game.gold += 10
  save()
  return true
}

// ---- hikâyeler ----
export function finishStory(stopId, correct) {
  if (!correct || game.storiesRead[stopId]) return null
  game.storiesRead[stopId] = true
  addXp(15)
  game.gold += 5
  save()
  return { xp: 15, gold: 5 }
}

// ---- dışa / içe aktarma (telefon ↔ bilgisayar) ----
// ---- Eşleştirme Yarışı ----
export function finishMatch({ matched, seconds }) {
  if (game.week.start !== weekStart()) game.week = { start: weekStart(), seconds: 0 }
  game.week.seconds += seconds
  const xp = matched * 3
  const gold = Math.floor(matched / 2)
  const record = matched > game.matchBest
  if (record) game.matchBest = matched
  if (xp > 0) addXp(xp)
  game.gold += gold
  save()
  return { xp, gold, record, best: game.matchBest }
}

// ---- Günün Bulmacası ----
export function puzzleToday() {
  if (game.puzzle.day !== today()) game.puzzle = { day: today(), guesses: [], hint: false, done: false, won: false }
  return game.puzzle
}
export function puzzleDoneToday() {
  return game.puzzle.day === today() && game.puzzle.done
}
export function puzzleHint() {
  puzzleToday().hint = true
  save()
}
// Bir tahmin ekler; bulmaca bittiyse ödülü verir ve döndürür
export function puzzleGuess(guess, answer) {
  const p = puzzleToday()
  if (p.done || p.guesses.length >= 6) return null
  p.guesses.push(guess)
  const won = guess === answer
  if (!won && p.guesses.length < 6) { save(); return null }
  p.done = true
  p.won = won
  const st = game.puzzleStats
  const n = p.guesses.length
  st.played++
  if (won) {
    st.won++
    st.dist[n - 1]++
    st.streak = dayDiff(today(), st.last) === 1 ? st.streak + 1 : 1
    st.best = Math.max(st.best, st.streak)
  } else st.streak = 0
  st.last = today()
  const xp = won ? 20 + (7 - n) * 5 : 5
  const gold = won ? (p.hint ? 5 : 10 + (7 - n) * 2) : 0
  addXp(xp)
  game.gold += gold
  save()
  return { xp, gold, won, n }
}

// ---- Dilbilgisi dersi (Liman) ----
export function finishGrammar({ stopId, correct, total, seconds }) {
  if (game.week.start !== weekStart()) game.week = { start: weekStart(), seconds: 0 }
  game.week.seconds += seconds
  const prev = game.grammar[stopId]
  game.grammar[stopId] = { best: Math.max(prev?.best ?? 0, correct), last: correct, total, at: Date.now() }
  const xp = correct * 10 + 10
  const gold = prev ? 2 : 10
  addXp(xp)
  game.gold += gold
  save()
  return { xp, gold, first: !prev }
}

// ---- Seviye testi ----
export function finishLevelTest(skills) {
  const vals = Object.values(skills)
  const overall = vals.reduce((a, b) => a + b, 0) / vals.length
  const first = game.levelTests.length === 0
  game.levelTests.push({ at: Date.now(), skills, overall })
  const xp = 40
  const gold = first ? 30 : 10
  addXp(xp)
  game.gold += gold
  save()
  return { xp, gold, prev: game.levelTests.at(-2) ?? null }
}

export function exportJson() {
  game.lastBackup = Date.now()
  save()
  return JSON.stringify({ app: 'ingilizce-kocu', v: 1, at: new Date().toISOString(), data: game }, null, 1)
}
export function importJson(text) {
  const obj = JSON.parse(text)
  const data = obj?.app === 'ingilizce-kocu' ? obj.data : null
  if (!data || typeof data.cards !== 'object') throw new Error('Bu dosya İngilizce Koçu yedeği değil.')
  Object.assign(game, fresh(), data)
  save()
}

// ---- kendi kelimelerin (hikâyeden eklenenler) ----
export function inDeck(w) {
  return allWords.some(x => x.w === w) || game.custom.some(x => x.w === w)
}
export function addCustom(word) {
  if (inDeck(word.w)) return false
  game.custom.push(word)
  // hemen "Tekrar zamanı"na düşsün
  game.cards[word.w] = { box: 1, due: Date.now(), seen: 0, wrong: 0 }
  save()
  return true
}

// ---- Hata Avı: hangi hatalar sorulsun, nasıl ilerlesin ----
export function pickErrors(items, n = 8) {
  const now = Date.now()
  const due = [], unseen = [], rest = []
  for (const it of items) {
    const b = game.errBox[it.id]
    if (!b) unseen.push(it)
    else if (b.due <= now) due.push(it)
    else rest.push(it)
  }
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1])
  rest.sort((p, q) => game.errBox[p.id].due - game.errBox[q.id].due)
  return [...mix(due), ...mix(unseen), ...rest].slice(0, n)
}
export function rateError(id, ok) {
  const b = game.errBox[id] ?? { box: 0, due: 0 }
  b.box = ok ? Math.min(INTERVALS.length - 1, b.box + 1) : 1
  b.due = today() + INTERVALS[b.box] * DAY
  game.errBox[id] = b
}
export function errorStats(items) {
  const solid = items.filter(it => (game.errBox[it.id]?.box ?? 0) >= 3).length
  const seen = items.filter(it => game.errBox[it.id]).length
  return { solid, seen, total: items.length }
}

// ---- Okuma Sprinti ----
export function finishSprint({ storyId, wpm, score, seconds }) {
  if (game.week.start !== weekStart()) game.week = { start: weekStart(), seconds: 0 }
  game.week.seconds += seconds
  // 500 kelime/dk üstü okumadan geçmek demektir: kaydedilmez, ödül yalnızca doğrulara
  const valid = wpm <= 500
  const list = game.sprints[storyId] ?? []
  const prev = list.length ? list[list.length - 1] : null
  const bestEff = Math.max(0, ...Object.values(game.sprints).flat().map(x => Math.round(x.wpm * x.score / 3)))
  if (valid) {
    list.push({ wpm, score, at: Date.now() })
    game.sprints[storyId] = list.slice(-5)
  }
  const eff = Math.round(wpm * score / 3)
  const xp = (valid ? 5 : 0) + score * 10
  const gold = valid ? score * 3 : 0
  addXp(xp)
  game.gold += gold
  save()
  return { xp, gold, prev, eff, valid, record: valid && eff > bestEff }
}
export function sprintCount(storyId) {
  return game.sprints[storyId]?.length ?? 0
}

// ---- Bölge Finali ----
export function finishBoss({ regionId, won, correct, total, hearts, seconds }) {
  if (game.week.start !== weekStart()) game.week = { start: weekStart(), seconds: 0 }
  game.week.seconds += seconds
  const xp = correct * 10
  let gold = Math.floor(correct / 2)
  let first = false
  if (won) {
    const b = game.bossWins[regionId] ?? { wins: 0, best: 0, at: 0 }
    first = b.wins === 0
    gold += first ? 100 : 30
    b.wins += 1
    b.best = Math.max(b.best, hearts)
    b.at = Date.now()
    game.bossWins[regionId] = b
  }
  addXp(xp)
  game.gold += gold
  save()
  return { xp, gold, first }
}
