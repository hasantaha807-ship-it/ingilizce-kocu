import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// host: true → aynı Wi-Fi'deki telefondan açılabilsin
// base: './' → ileride GitHub Pages'te de çalışsın
export default defineConfig({
  plugins: [svelte()],
  base: './',
  server: { host: true },
})
