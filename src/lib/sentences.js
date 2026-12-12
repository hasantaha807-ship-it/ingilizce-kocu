// Dinleme oyunları için cümle havuzu: durakların hikâye cümleleri + kelime örnekleri
import { allStories } from './data/regions.js'
import { isimler } from './data/sozluk.js'

const RX_TARGET = /\[([^\]|]+)(?:\|[^\]]+)?\]/g
const RX_SENT = /[^.!?]+[.!?]+["”]?\s*|[^.!?]+$/g

export function words(sentence) {
  return sentence.replace(/[.,!?;:"“”()]/g, ' ').split(/\s+/).filter(Boolean)
}
// Kartta gösterilecek biçim: özel isimler ve I dışında küçük harf
export function tileText(w) {
  const low = w.toLowerCase()
  if (w === 'I' || /^I'/.test(w)) return w
  if (isimler.has(low) || isimler.has(low.replace(/'s$/, ''))) return w
  if (w.length > 1 && w === w.toUpperCase() && /[A-ZÇĞİÖŞÜ]/.test(w)) return w
  return low
}

export function sentencePool(stops, { min = 5, max = 14 } = {}) {
  const out = new Set()
  for (const s of stops) {
    const st = allStories[s.id]
    if (st) {
      for (const par of st.text) {
        for (const raw of par.replace(RX_TARGET, '$1').match(RX_SENT) ?? []) {
          const txt = raw.trim()
          if (/["“”]/.test(txt)) continue          // diyaloglar dinlemede karışık olur
          const n = words(txt).length
          if (n >= min && n <= max) out.add(txt)
        }
      }
    }
    for (const w of s.words) {
      const n = words(w.ex).length
      if (n >= min && n <= max) out.add(w.ex)
    }
  }
  return [...out]
}

export function shuffle(a) {
  a = [...a]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
