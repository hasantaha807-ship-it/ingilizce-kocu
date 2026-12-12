import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'

const app = mount(App, {
  target: document.getElementById('app'),
})

// İlerleme tarayıcı tarafından silinmesin diye kalıcı depolama iste
navigator.storage?.persist?.().catch(() => {})

export default app

// Yayınlanmış sürümde internetsiz çalışma için service worker
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
  })
}
