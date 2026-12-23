import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    name: 'tessera',
    environment: 'node',
    include: ['src/**/*.test.ts', 'docs/**/*.test.ts', 'test/guards/**/*.test.ts'],
  },
})
