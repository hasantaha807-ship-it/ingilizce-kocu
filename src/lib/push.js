// Günlük hatırlatma bildirimi (web push). Genel anahtar herkese açık olabilir;
// gizli anahtar yalnızca GitHub'daki VAPID_PRIVATE_KEY sırrında durur.
export const VAPID_PUBLIC = 'BBsH3tXzRiyd0pxIrR_RBOwliGh7G_dskc-WDXFW0Ea51k51KpBDR9LOBMF0S3oo7g75NOoaelB9rhWvDnIjpGk'
export const SECRET_URL = 'https://github.com/hasantaha807-ship-it/ingilizce-kocu/settings/secrets/actions/new'

function b64ToBytes(s) {
  const pad = '='.repeat((4 - (s.length % 4)) % 4)
  const raw = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(raw, c => c.charCodeAt(0))
}

export function pushSupported() {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
}

async function registration() {
  const reg = await navigator.serviceWorker.getRegistration()
  if (!reg) throw new Error('Bildirimler yalnızca yayınlanmış uygulamada çalışır (telefondaki tilki simgesi).')
  return reg
}

// İzin ister, aboneliği oluşturur ve GitHub'a kaydedilecek kodu döndürür
export async function enablePush() {
  const perm = await Notification.requestPermission()
  if (perm !== 'granted') throw new Error('Bildirim izni verilmedi. Telefonun ayarlarından bu uygulamaya bildirim izni verebilirsin.')
  const reg = await registration()
  let sub = await reg.pushManager.getSubscription()
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(VAPID_PUBLIC) })
  return JSON.stringify(sub)
}

export async function currentSubscription() {
  try {
    const reg = await navigator.serviceWorker.getRegistration()
    const sub = await reg?.pushManager.getSubscription()
    return sub ? JSON.stringify(sub) : null
  } catch (e) { return null }
}

export async function testNotification() {
  const reg = await registration()
  await reg.showNotification('İngilizce Koçu', {
    body: 'Bildirimler çalışıyor 🎉 Her akşam seni böyle hatırlatacağım.',
    icon: 'icon-192.png', badge: 'icon-192.png', tag: 'ik-test',
  })
}
