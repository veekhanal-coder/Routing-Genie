import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: './' makes the built asset paths relative, so the app works whether
// it's served from https://<user>.github.io/<repo>/ or from a custom domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})
