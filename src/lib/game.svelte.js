// Uygulamanın tüm ilerlemesi burada. Tarayıcıda (localStorage) saklanır.
import { region } from './data/kampus.js'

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
}

export function setDark(v) {
  game.dark = v
  save()
}

// ---- durak durumu ----
export function currentIndex() {
  const i = region.stops.findIndex(s => !game.doneStops.includes(s.id))
  return i === -1 ? region.stops.length : i
}
export function stopState(i) {
  const s = region.stops[i]
  if (game.doneStops.includes(s.id)) return 'done'
  return i === currentIndex() ? 'current' : 'locked'
}

// ---- tekrar (aralıklı tekrar) ----
export function dueWords() {
  const now = Date.now()
  const all = [...region.stops.flatMap(s => s.words), ...game.custom]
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
  const t = today()
  if (game.lastDay !== t) {
    game.streak = game.lastDay === t - DAY ? game.streak + 1 : 1
    game.lastDay = t
  }
  if (game.week.start !== weekStart()) game.week = { start: weekStart(), seconds: 0 }
  game.week.seconds += seconds

  const xp = correct * 10
  let gold = 5 + correct * 2
  let unlocked = null
  if (stopId && !game.doneStops.includes(stopId)) {
    game.doneStops.push(stopId)
    gold += 20
    const next = region.stops[currentIndex()]
    unlocked = next ? next.name : null
  }
  game.xp += xp
  game.gold += gold
  save()
  return { xp, gold, unlocked, correct, total }
}

export function resetAll() {
  Object.assign(game, fresh())
  save()
}

// ---- hikâyeler ----
export function finishStory(stopId, correct) {
  if (!correct || game.storiesRead[stopId]) return null
  game.storiesRead[stopId] = true
  game.xp += 15
  game.gold += 5
  save()
  return { xp: 15, gold: 5 }
}

// ---- dışa / içe aktarma (telefon ↔ bilgisayar) ----
export function exportJson() {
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
  return region.stops.some(s => s.words.some(x => x.w === w)) || game.custom.some(x => x.w === w)
}
export function addCustom(word) {
  if (inDeck(word.w)) return false
  game.custom.push(word)
  // hemen "Tekrar zamanı"na düşsün
  game.cards[word.w] = { box: 1, due: Date.now(), seen: 0, wrong: 0 }
  save()
  return true
}
