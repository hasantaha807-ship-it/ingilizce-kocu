const synth = globalThis.window?.speechSynthesis
const english = /^en(?:[-_]|$)/i
const american = /^en[-_]US(?:[-_]|$)/i
const natural = /\b(natural|neural|premium|enhanced|online|google)\b/i
let playbackId = 0

// Bazı tarayıcılar ses listesini ilk çağrıdan sonra yükler.
synth?.getVoices()

function voiceRank(voice) {
  const quality = natural.test(voice.name) ? 2 : 0
  const accent = american.test(voice.lang) ? 1 : 0
  return quality + accent
}

export function speak(text, rate = 0.9, onend) {
  if (!synth) { onend?.(); return }
  stopSpeaking()
  const id = playbackId
  const online = globalThis.navigator?.onLine !== false
  const voices = synth.getVoices()
    .filter(voice => english.test(voice.lang))
    .sort((a, b) => voiceRank(b) - voiceRank(a))
  const preferred = voices.find(voice => online || voice.localService)
  const local = voices.find(voice => voice.localService)

  function play(voice, canRetry) {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = voice?.lang ?? 'en-US'
    utterance.rate = rate
    if (voice) utterance.voice = voice
    utterance.onend = () => {
      if (id === playbackId) onend?.()
    }
    utterance.onerror = event => {
      if (id !== playbackId || event.error === 'canceled' || event.error === 'interrupted') return
      if (canRetry) play(local, false)
      else onend?.()
    }
    synth.speak(utterance)
  }

  play(preferred, Boolean(preferred && !preferred.localService))
}

export function stopSpeaking() {
  playbackId += 1
  synth?.cancel()
}
