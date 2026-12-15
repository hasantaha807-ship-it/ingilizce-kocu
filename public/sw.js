// İnternetsiz çalışma: açılan her dosya önbelleğe alınır.
// Sayfa (HTML) önce internetten denenir ki güncellemeler gelsin; internet yoksa önbellekten açılır.
const CACHE = 'ik-v2'
const META = 'ik-meta'   // uygulamanın bıraktığı özet (seri, tekrar sayısı, günlük hedef)
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './favicon.svg']

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== META).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', e => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  const sameOrigin = url.origin === self.location.origin
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)
  if (!sameOrigin && !isFont) return

  if (req.mode === 'navigate') {
    e.respondWith(
      // GitHub Pages sayfayı 10 dk önbellekte tutar; güncellemeler hemen gelsin diye sunucuya sor
      fetch(req.url, { cache: 'no-cache' }).then(res => {
        const copy = res.clone()
        caches.open(CACHE).then(c => c.put('./index.html', copy))
        return res
      }).catch(() => caches.match('./index.html'))
    )
    return
  }

  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone()
        caches.open(CACHE).then(c => c.put(req, copy))
      }
      return res
    }))
  )
})

// ---- Günlük hatırlatma bildirimi ----
const DAY = 86400000
function todayStart() {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
}
async function readMeta() {
  try {
    const c = await caches.open(META)
    const r = await c.match('meta.json')
    return r ? await r.json() : null
  } catch (e) { return null }
}
function compose(m) {
  const t = todayStart()
  if (!m) return { title: 'Bugün 5 dakika İngilizce? 🦊', body: 'Hızlı tur 60 saniye sürüyor. Haydi bir tur!' }
  const sameDay = Math.round((t - m.day) / DAY) === 0
  const xp = sameDay ? m.todayXp : 0
  const due = m.due || 0
  if (xp >= m.goal) {
    return { title: 'Bugünkü hedef tamam ✓', body: due > 0 ? `Harika! İstersen ${due} kelimelik tekrarı da bitir, yarın daha kolay olur.` : 'Harika gidiyorsun. Yarın görüşürüz 🦊' }
  }
  // özet birkaç gün önce yazıldıysa ve koruyucular yetmiyorsa seri bozulmuştur
  const gap = Math.round((t - m.day) / DAY)
  const streak = gap - 1 > (m.shields || 0) ? 0 : (m.streak || 0)
  const left = Math.max(0, m.goal - xp)
  if (streak > 0) {
    return {
      title: `🔥 ${streak} günlük serin bekliyor`,
      body: due > 0 ? `${due} kelime tekrar bekliyor · Hedefe ${left} XP kaldı` : `Hedefe ${left} XP kaldı · Hızlı tur 60 saniye`,
    }
  }
  return { title: 'Yeni bir seri başlatalım mı? 🦊', body: due > 0 ? `${due} kelime tekrar bekliyor.` : 'Bugün bir durak ya da 60 saniyelik hızlı tur yeter.' }
}
self.addEventListener('push', e => {
  e.waitUntil(readMeta().then(m => {
    const { title, body } = compose(m)
    return self.registration.showNotification(title, {
      body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'ik-daily', renotify: true, data: { url: './' },
    })
  }))
})
self.addEventListener('notificationclick', e => {
  e.notification.close()
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus()
    return self.clients.openWindow(e.notification.data?.url || './')
  }))
})
