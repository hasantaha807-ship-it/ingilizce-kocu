// Tarayıcının kendi sesiyle İngilizce okuma (ücretsiz, internetsiz)
let voice = null
function pickVoice() {
  const vs = window.speechSynthesis?.getVoices() ?? []
  voice = vs.find(v => /en[-_]US/i.test(v.lang) && /natural|online|google/i.test(v.name))
       || vs.find(v => /en[-_]US/i.test(v.lang))
       || vs.find(v => /^en/i.test(v.lang)) || null
}
if (typeof window !== 'undefined' && window.speechSynthesis) {
  pickVoice()
  window.speechSynthesis.onvoiceschanged = pickVoice
}
// onend: okuma bitince (ya da hata olunca) çağrılır
export function speak(text, rate = 0.9, onend) {
  if (!window.speechSynthesis) { onend?.(); return }
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = rate
  if (voice) u.voice = voice
  if (onend) { u.onend = onend; u.onerror = onend }
  window.speechSynthesis.speak(u)
}
export function stopSpeaking() {
  window.speechSynthesis?.cancel()
}
