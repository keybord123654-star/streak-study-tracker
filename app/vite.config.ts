import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.ts',
    // Node's experimental built-in `localStorage` global
    // (--experimental-webstorage, on by default in newer Node versions)
    // shadows jsdom's window.localStorage with a broken stub (missing
    // methods like `.clear()`). Disable it for test worker processes so
    // jsdom's real Storage implementation is used instead.
    env: {
      NODE_OPTIONS: '--no-experimental-webstorage',
    },
  },
})
