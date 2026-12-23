import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const SHAPES = "[data-part='shapes']"
const LIGHT = 'tessera-light'

async function openAtNight(page: Page, demo: string): Promise<void> {
  await page.clock.install({ time: 0 })
  await open(page, demo)
  await page.clock.pauseAt(10_000)
  await page.clock.runFor(1000)
}

function readPlaces(page: Page): Promise<readonly string[]> {
  return page
    .locator("[data-slot='drawing'] :is([data-block='text'], [data-block='media'], [data-block='box'])")
    .evaluateAll((things) => things.map((thing) => JSON.stringify(thing.getBoundingClientRect())))
}

function countLines(shapes: Locator): Promise<number> {
  return shapes.evaluate((layer) => getComputedStyle(layer).clipPath.split('M').length - 1)
}

test('skeleton keeps every thing where it stands when the data come', async ({ page }) => {
  await openAtNight(page, 'skeleton/KnownWords')
  await expect(page.getByText('Ada Lovelace')).toBeHidden()
  const before = await readPlaces(page)
  await page.getByRole('button', { name: 'Finish' }).click()
  await page.clock.runFor(1)
  await expect(page.getByText('Ada Lovelace')).toBeVisible()
  await expect(page.locator(SHAPES)).toHaveCount(0)
  expect(before.length).toBeGreaterThan(0)
  expect(await readPlaces(page)).toEqual(before)
})

test('skeleton draws every line as long as its words, and a line of its own for a text without words', async ({ page }) => {
  await page.setViewportSize({ width: 420, height: 700 })
  await open(page, 'skeleton/Extremes')
  const [empty, known] = [page.locator(SHAPES).first(), page.locator(SHAPES).nth(1)]
  const words = await page.getByText('A paragraph whose words').evaluate((text) => {
    const range = document.createRange()
    range.selectNodeContents(text)
    const { left, right } = range.getBoundingClientRect()
    return { left, right, lines: range.getClientRects().length }
  })
  const drawn = await known.boundingBox()
  expect(drawn?.x).toBeCloseTo(words.left, 1)
  expect((drawn?.x ?? 0) + (drawn?.width ?? 0)).toBeCloseTo(words.right, 1)
  expect(await countLines(known)).toBe(words.lines)
  expect(await countLines(empty)).toBe(1)
})

test('skeleton waits a moment at the start, and then stays long enough to be seen', async ({ page }) => {
  await openAtNight(page, 'skeleton/KnownWords')
  const name = page.getByText('Ada Lovelace')
  await page.getByRole('button', { name: 'Finish' }).click()
  await page.clock.runFor(1)
  await page.getByRole('button', { name: 'Refresh' }).click()
  await expect(name).toBeHidden()
  await page.clock.runFor(1)
  await expect(page.locator("[data-starting-style] > [data-part='shapes']")).toHaveCount(0)
  await page.getByRole('button', { name: 'Finish' }).click()
  await page.clock.runFor(470)
  await expect(name).toBeHidden()
  await page.clock.runFor(10)
  await expect(name).toBeVisible()
})

test('skeleton takes its view away from the keyboard and tells a reader what is loading', async ({ page }) => {
  await open(page, 'skeleton/Controls')
  await expect(page.getByRole('button')).toHaveCount(0)
  await page.keyboard.press('Tab')
  expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true)
  await expect(page.locator("[aria-live='polite'] p").first()).toHaveText('Loading the settings')
  await expect(page.locator("[aria-busy='true']")).toHaveCount(1)
})

for (const dir of ['ltr', 'rtl'] as const) {
  test(`skeleton has one light on the whole screen, ${dir}`, async ({ page }) => {
    await open(page, 'skeleton/SideBySide', { dir })
    await expect(page.locator(SHAPES)).toHaveCount(2)
    const [first = 0, second = 1] = await page.evaluate((name) => {
      const lights = document.getAnimations().filter((run) => run instanceof CSSAnimation && run.animationName === name)
      return lights.map(({ effect }) => {
        const { left, width } = (effect instanceof KeyframeEffect ? effect.target?.getBoundingClientRect() : undefined) ?? new DOMRect()
        return (left + 2 * width) / (innerWidth + width)
      })
    }, LIGHT)
    const apart = Math.abs(first - second) % 1
    expect(Math.min(apart, 1 - apart)).toBeLessThan(0.001)
  })
}

test('skeleton stands still when motion is off', async ({ page }) => {
  await open(page, 'skeleton/SideBySide', { motion: 'off' })
  await expect(page.locator(SHAPES)).toHaveCount(2)
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
})
