import { chromium, type Browser, type BrowserContextOptions, type Page } from '@playwright/test'
import { THEME } from '../../src/theme/choices'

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
  readonly in?: 'row' | 'column' | 'card'
}

const START_LIMIT = 10_000
const WIDE_WINDOW = '--window-size=2600,900'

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
  const [examples = '', list] = demo.split('#')
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(String(error)))
  await page.goto(addressOf(examples, axes))
  await waitForStage(page, problems)
  if (list === undefined) return
  await clickList(page, list)
  await settle(page)
}

export async function clickList(page: Page, list: string): Promise<void> {
  await page.getByRole('button', { name: list }).or(page.getByRole('combobox', { name: list })).click()
}

export async function openStill(page: Page, demo: string, axes: Axes = {}): Promise<void> {
  await open(page, demo, axes)
  await holdStill(page)
}

export async function holdStill(page: Page): Promise<void> {
  await page.evaluate(async (hold) => {
    document.documentElement.setAttribute(hold, '')
    for (const animation of document.getAnimations()) {
      if (animation.timeline !== document.timeline) continue
      if (animation.effect?.getComputedTiming().endTime === Infinity) animation.cancel()
      else animation.finish()
    }
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  }, THEME.holdAttribute)
}

export async function settle(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const wait = (frames: number): Promise<void> => (frames === 0 ? Promise.resolve() : new Promise((resolve) => requestAnimationFrame(() => resolve(wait(frames - 1)))))
    await wait(4)
  })
}

export async function showWholePage(page: Page): Promise<void> {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  await page.setViewportSize({ width: page.viewportSize()?.width ?? 0, height })
}

export async function withPage(browser: Browser, options: BrowserContextOptions, run: (page: Page) => Promise<void>): Promise<void> {
  const context = await browser.newContext(options)
  try {
    await run(await context.newPage())
  } finally {
    await context.close()
  }
}

export async function withScreenScale(scale: number, baseURL: string, run: (page: Page) => Promise<void>): Promise<void> {
  const browser = await chromium.launch({ channel: 'chromium', args: [`--force-device-scale-factor=${scale}`, WIDE_WINDOW] })
  const options: BrowserContextOptions = { baseURL, viewport: null }
  Object.assign(options, { deviceScaleFactor: undefined })
  try {
    await withPage(browser, options, run)
  } finally {
    await browser.close()
  }
}
