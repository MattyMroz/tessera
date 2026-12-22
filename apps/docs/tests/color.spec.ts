import { expect, test, type Locator, type Page } from '@playwright/test'
import { visitSite } from './helpers'

const THEMING = '/docs/theming'
const COLOR = '/docs/pillars/color'
const STORAGE = 'ts-appearance'
const INPUT = '--ts-in-color-accent'
const SCRIPTS = '**/_next/static/chunks/**'
const MODES = ['light', 'dark'] as const
const NOT_COLORS = ['voilet', 'red; background: url(x)', 'inherit', 42] as const
const MOVES = 8
const STEP = 9
const BETWEEN_MOVES = 80

function ownColor(page: Page): Locator {
  return page.getByRole('main').getByRole('button', { name: /^Your own color/ }).first()
}

async function save(page: Page, choices: unknown): Promise<void> {
  await page.addInitScript(({ key, saved }) => localStorage.setItem(key, JSON.stringify({ version: 1, choices: saved })), { key: STORAGE, saved: choices })
}

function shown(page: Page): Promise<{ readonly accent: string | null; readonly input: string }> {
  return page.evaluate((input) => ({ accent: document.documentElement.getAttribute('data-accent'), input: document.documentElement.style.getPropertyValue(input) }), INPUT)
}

function saved(page: Page): Promise<unknown> {
  return page.evaluate((key) => (JSON.parse(localStorage.getItem(key) ?? '{}') as { choices?: { accent?: unknown } }).choices?.accent, STORAGE)
}

function valueIn(target: Locator, name: string): Promise<string> {
  return target.evaluate((element, variable) => getComputedStyle(element).getPropertyValue(variable), name)
}

async function drag(page: Page, during: () => Promise<string>): Promise<readonly string[]> {
  const area = await page.getByRole('slider', { name: /^Saturation/ }).boundingBox()
  if (!area) throw new Error('no field of color')
  const seen: string[] = []
  await page.mouse.move(area.x + STEP, area.y + STEP)
  await page.mouse.down()
  for (let move = 1; move <= MOVES; move++) {
    await page.mouse.move(area.x + STEP + move * STEP, area.y + STEP + move)
    await page.waitForTimeout(BETWEEN_MOVES)
    seen.push(await during())
  }
  return seen
}

test('chooses the own color when its dot opens, keeps it after a reload and lets a named accent replace it', async ({ page }) => {
  await visitSite(page, THEMING)
  await expect(ownColor(page)).toHaveAttribute('aria-pressed', 'false')
  await ownColor(page).click()
  await expect(ownColor(page)).toHaveAttribute('aria-pressed', 'true')
  const own = await shown(page)
  expect(own.accent).toBe('custom')
  expect(own.input).toMatch(/^#[\da-f]{6}$/)
  expect(await saved(page)).toBe(own.input)
  await page.reload()
  expect(await shown(page)).toEqual(own)
  await page.getByRole('main').getByRole('radio', { name: 'teal', exact: true }).first().click()
  expect(await shown(page)).toEqual({ accent: 'teal', input: '' })
  expect(await saved(page)).toBe('teal')
})

test('paints the page with every move of a drag and saves the color once, when the drag ends', async ({ page }) => {
  await page.addInitScript((key) => {
    const { setItem } = Storage.prototype
    Storage.prototype.setItem = function count(name: string, value: string) {
      if (name === key) document.documentElement.dataset.saves = String(Number(document.documentElement.dataset.saves ?? 0) + 1)
      setItem.call(this, name, value)
    }
  }, STORAGE)
  await visitSite(page, THEMING)
  await ownColor(page).click()
  const saves = (): Promise<number> => page.evaluate(() => Number(document.documentElement.dataset.saves ?? 0))
  const before = await saves()
  const button = page.getByRole('main').getByRole('button', { name: 'Export', exact: true })
  const colors = await drag(page, () => valueIn(button, '--ts-color-tint'))
  expect(new Set(colors).size).toBe(MOVES)
  expect(await saves()).toBe(before)
  await page.mouse.up()
  await expect.poll(saves).toBe(before + 1)
  expect(await saved(page)).toBe((await shown(page)).input)
})

for (const accent of NOT_COLORS) {
  test(`starts in black and white when the saved accent is ${JSON.stringify(accent)}`, async ({ page }) => {
    await save(page, { accent })
    await page.goto(THEMING)
    expect(await shown(page)).toEqual({ accent: 'contrast', input: '' })
  })
}

for (const pageMode of MODES) {
  test(`shows both modes side by side with their own colors on a ${pageMode} page`, async ({ page }) => {
    const wholePage: Record<string, string> = {}
    for (const mode of MODES) {
      await save(page, { mode })
      await page.goto(COLOR)
      wholePage[mode] = (await Promise.all(['--ts-color-label', '--ts-color-background', '--ts-color-tint', '--ts-depth-raised-bg'].map((name) => valueIn(page.locator('html'), name)))).join(' ')
    }
    expect(wholePage.light).not.toBe(wholePage.dark)
    await save(page, { mode: pageMode })
    await page.goto(COLOR)
    for (const mode of MODES) {
      const part = page.locator(`#preview [data-mode="${mode}"]`).first()
      expect((await Promise.all(['--ts-color-label', '--ts-color-background', '--ts-color-tint', '--ts-depth-raised-bg'].map((name) => valueIn(part, name)))).join(' '), mode).toBe(wholePage[mode])
    }
  })
}

test('gives the samples the colors of a dark page before any script of the page runs', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.route(SCRIPTS, (route) => (route.request().resourceType() === 'script' ? route.abort() : route.continue()))
  await page.goto(COLOR)
  const label = await valueIn(page.locator('html[data-mode="dark"]'), '--ts-color-label')
  for (const sample of ['#rule', '#share', '#accents li']) {
    expect(await valueIn(page.locator(`${sample} [data-recipe="text"]`).first(), '--ts-color-label'), sample).toBe(label)
  }
})
