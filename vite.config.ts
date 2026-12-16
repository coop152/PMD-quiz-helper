import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The path the site is hosted at. Set by the GitHub Pages workflow in `.github/workflows/deploy.yml`.
  base: process.env.BASE_PATH ?? '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [svelte()],
})
