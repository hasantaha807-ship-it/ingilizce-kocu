import { region as kampus } from './kampus.js'
import { region as sehir } from './sehir.js'
import { stories as kampusStories } from './kampus-stories.js'
import { stories as sehirStories } from './sehir-stories.js'

export const regions = [kampus, sehir]
export const allStories = { ...kampusStories, ...sehirStories }
export const allStops = regions.flatMap(r => r.stops.map(s => ({ ...s, regionId: r.id })))
export const allWords = regions.flatMap(r => r.stops.flatMap(s => s.words))

export function regionOfStop(stopId) {
  return regions.find(r => r.stops.some(s => s.id === stopId))
}
