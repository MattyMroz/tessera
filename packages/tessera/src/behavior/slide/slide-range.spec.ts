import { expect, test, type Locator } from '@playwright/test'
import { findSlider, lineOf, settle } from '../../../test/browser/behavior/grip'
import { open } from '../../../test/browser/open'

const WAY = 40
const FAR = 400
const STEP = 3.4

function ringOf(grip: Locator): Promise<string> {
  return grip.evaluate((element) => getComputedStyle(element).outlineStyle)
}

test('the nearer of two grips answers and takes the focus', async ({ page }) => {
  await open(page, 'slider/Span')
  const [low, high] = [findSlider(page, 'Lowest price'), findSlider(page, 'Highest price')]
  const from = await lineOf(high)
  await page.mouse.click(from.x + WAY, from.y)
  await settle(page)
  await expect(high).toBeFocused()
  await expect(low).toHaveAttribute('aria-valuenow', '150')
  expect(Math.abs((await lineOf(high)).x - from.x - WAY)).toBeLessThan(STEP)
  const start = await lineOf(low)
  await page.mouse.move(start.x, start.y)
  await page.mouse.down()
  await page.mouse.move(start.x + FAR, start.y, { steps: 6 })
  await page.mouse.up()
  await expect(low).toBeFocused()
  await expect(low).toHaveAttribute('aria-valuenow', (await high.getAttribute('aria-valuenow')) ?? '')
})

test('two grips on one number go apart again, each to its own side', async ({ page }) => {
  await open(page, 'slider/Extremes')
  const [low, high] = [findSlider(page, 'From').last(), findSlider(page, 'To').last()]
  const [left, right] = [await lineOf(low), await lineOf(high)]
  expect(right.x).toBeGreaterThan(left.x)
  await page.mouse.move(right.x, right.y)
  await page.mouse.down()
  await page.mouse.move(right.x + WAY, right.y, { steps: 4 })
  await page.mouse.up()
  await expect(high).toBeFocused()
  await expect(low).toHaveAttribute('aria-valuenow', '50')
  expect(Number(await high.getAttribute('aria-valuenow'))).toBeGreaterThan(50)
})

for (const [demo, name] of [
  ['slider/Preview', 'Brightness'],
  ['slider/Span', 'Highest price'],
] as const) {
  test(`a hand shows no ring in ${demo}, and a key brings it`, async ({ page }) => {
    await open(page, demo)
    const grip = findSlider(page, name)
    const { x, y } = await lineOf(grip)
    await page.mouse.click(x + WAY, y)
    await expect(grip).toBeFocused()
    expect(await ringOf(grip)).toBe('none')
    await page.keyboard.press('ArrowLeft')
    expect(await ringOf(grip)).toBe('solid')
  })
}
