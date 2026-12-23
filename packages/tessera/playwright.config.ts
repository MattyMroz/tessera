import { defineConfig, devices } from '@playwright/test'

const PORT = Number(process.env.HARNESS_PORT ?? 4320)
const ORIGIN = `http://localhost:${PORT}`
const SOURCES = process.env.HARNESS_FROM === 'dist' ? '' : '--conditions=source '
const [current, total] = (process.env.HARNESS_PART ?? '1/1').split('/').map(Number)

export default defineConfig({
  testMatch: ['src/**/*.spec.ts', 'test/browser/**/*.spec.ts'],
  fullyParallel: true,
  forbidOnly: true,
  shard: { current: current ?? 1, total: total ?? 1 },
  workers: Number(process.env.HARNESS_WORKERS ?? 6),
  reporter: './test/browser/short-reporter.ts',
  use: { baseURL: ORIGIN, headless: true },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chromium' } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: { command: `bun ${SOURCES}test/browser/serve.ts`, url: `${ORIGIN}/tessera.css`, reuseExistingServer: false },
})
