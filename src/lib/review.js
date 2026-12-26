import { game, today, save, addXp } from './game.svelte.js'
import { dersler } from './data/dilbilgisi.js'

export function dueTopics() {
  return Object.keys(dersler).filter(id => {
    const record = game.reviews[id]
    return record ? record.due <= today() : game.grammar[id]?.last < game.grammar[id]?.total
  })
}

export function scheduleGrammar(id, correct) {
  const old = game.reviews[id]
  const day = today()
  if (correct && old?.due > day && old.step > 0) return
  const step = correct ? Math.min((old?.step ?? 0) + 1, 4) : 0
  const date = new Date(day)
  date.setDate(date.getDate() + [1, 1, 3, 7, 16][step])
  const award = correct && old?.rewardDay !== day
  game.reviews[id] = {
    step, due: date.getTime(), count: (old?.count ?? 0) + 1,
    rewardDay: award ? day : old?.rewardDay
  }
  if (award) addXp(5)
  save()
}
