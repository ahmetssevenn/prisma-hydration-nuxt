import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { alias: { '~': fileURLToPath(new URL('.', import.meta.url)).replace(/[\\/]$/, '') } },
  // Kural testleri emülatör ister; yalnızca `npm run test:rules` ile çalışır.
  test: { include: process.argv.includes('--mode=rules') ? ['tests/rules/*.test.ts'] : ['tests/*.test.ts'] },
})
