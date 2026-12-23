import type { Browser, BrowserContextOptions, Page } from '@playwright/test'

export const MODES = ['light', 'dark'] as const
export const SIZES = ['sm', 'md', 'lg', 'xl'] as const
export const CORNERS = ['full', 'lg', 'md', 'sm', 'none'] as const
export const SCREEN_SCALES = [1, 1.25, 1.5] as const

export type Axes = {
  readonly mode?: (typeof MODES)[number]
  readonly size?: (typeof SIZES)[number]
  readonly corners?: (typeof CORNERS)[number]
  readonly accent?: string
  readonly motion?: 'on' | 'off'
  readonly platform?: 'app' | 'site'
  readonly dir?: 'ltr' | 'rtl'
}

const START_LIMIT = 10_000

export const FINGER: BrowserContextOptions = { hasTouch: true, isMobile: true, viewport: { width: 1280, height: 900 } }

export function addressOf(demo: string, axes: Axes = {}): string {
  return `/?${new URLSearchParams({ demo, ...axes })}`
}

export async function waitForStage(page: Page, problems: readonly string[] = []): Promise<void> {
  try {
    await page.locator('#root[data-ready]').waitFor({ state: 'attached', timeout: START_LIMIT })
  } catch (error) {
    throw new Error(`The stage did not start: ${problems.join(' | ')}`, { cause: error })
  }
}

export async function open(page: Page, demo: string, axes: Axes = {}): Promise<void> {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(String(error)))
  await page.goto(addressOf(demo, axes))
  await waitForStage(page, problems)
}

export async function withPage(browser: Browser, options: BrowserContextOptions, run: (page: Page) => Promise<void>): Promise<void> {
  const context = await browser.newContext(options)
  try {
    await run(await context.newPage())
  } finally {
    await context.close()
  }
}
