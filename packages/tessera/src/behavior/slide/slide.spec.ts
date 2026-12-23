import { expect, test } from '@playwright/test'
import { findSlider, lineOf, settle } from '../../../test/browser/behavior/grip'
import { open } from '../../../test/browser/open'

const NEAR = 6
const WAY = 40
const FAR = 400
const STEP = 1.7
const PIXEL = 0.6


for (const [dir, sign] of [
  ['ltr', 1],
  ['rtl', -1],
] as const) {
  test(`a grabbed tile does not jump and follows the hand one to one, ${dir}`, async ({ page }) => {
    await open(page, 'slider/Preview', { dir })
    const brightness = findSlider(page, 'Brightness')
    const { x, y } = await lineOf(brightness)
    await page.mouse.move(x + NEAR, y)
    await page.mouse.down()
    await settle(page)
    expect((await lineOf(brightness)).x).toBeCloseTo(x, 0)
    await page.mouse.move(x + NEAR + sign * WAY, y, { steps: 5 })
    await settle(page)
    expect(Math.abs((await lineOf(brightness)).x - x - sign * WAY)).toBeLessThan(PIXEL)
    expect(Number(await brightness.getAttribute('aria-valuenow'))).toBeGreaterThan(62)
    await page.mouse.up()
    await settle(page)
    expect(Math.abs((await lineOf(brightness)).x - x - sign * WAY)).toBeLessThan(STEP)
  })
}

test('a click brings the line under the pointer, near the line, far from it and in the middle of the tile', async ({ page }) => {
  await open(page, 'slider/Preview')
  const brightness = findSlider(page, 'Brightness')
  for (const by of [NEAR, -2 * NEAR, WAY + WAY, -FAR / 2]) {
    const { x, y } = await lineOf(brightness)
    await page.mouse.click(x + by, y)
    await settle(page)
    expect(Math.abs((await lineOf(brightness)).x - x - by), `${by} px away`).toBeLessThan(STEP)
  }
})

test('a stepped tile stays on its step until the pointer reaches the next one, both ways', async ({ page }) => {
  await open(page, 'slider/Preview')
  const effort = findSlider(page, 'Effort')
  const { x, y } = await lineOf(effort)
  const step = await effort.evaluate((track) => {
    const [, medium, high] = [...track.querySelectorAll("[data-part='dot']")].map((dot) => dot.getBoundingClientRect().left)
    return (high ?? 0) - (medium ?? 0)
  })
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + step - 2, y, { steps: 8 })
  await expect(effort).toHaveAttribute('aria-valuetext', 'Medium')
  await page.mouse.move(x + step + 1, y)
  await expect(effort).toHaveAttribute('aria-valuetext', 'High')
  await settle(page)
  expect((await lineOf(effort)).x).toBeCloseTo(x + step, 0)
  await page.mouse.move(x + 2, y, { steps: 8 })
  await expect(effort).toHaveAttribute('aria-valuetext', 'High')
  await page.mouse.move(x - 1, y)
  await expect(effort).toHaveAttribute('aria-valuetext', 'Medium')
  await page.mouse.up()
})

test('a click beside a dot chooses the nearest dot', async ({ page }) => {
  await open(page, 'slider/Preview')
  const effort = findSlider(page, 'Effort')
  const dot = await effort.locator("[data-part='dot']").nth(2).boundingBox()
  await page.mouse.click((dot?.x ?? 0) - NEAR, (dot?.y ?? 0) + 2)
  await expect(effort).toHaveAttribute('aria-valuetext', 'High')
})

test('the track gives way past its end, no more than the pillar says, and comes back', async ({ page }) => {
  await open(page, 'slider/Preview')
  const brightness = findSlider(page, 'Brightness')
  const before = await brightness.boundingBox()
  const { x, y } = await lineOf(brightness)
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + FAR + FAR, y, { steps: 8 })
  await expect(brightness).toHaveAttribute('aria-valuenow', '100')
  await settle(page)
  const pulled = await brightness.boundingBox()
  expect((pulled?.width ?? 0) - (before?.width ?? 0)).toBeCloseTo(8, 0)
  expect(pulled?.x).toBeCloseTo(before?.x ?? 0, 0)
  await page.mouse.up()
  await settle(page)
  expect(await brightness.boundingBox()).toEqual(before)
  expect(await brightness.getAttribute('style')).not.toContain('scale')
})

test('Escape gives the number from before the drag back, and the hand saves once', async ({ page }) => {
  await open(page, 'slider/Commit')
  const master = findSlider(page, 'Master')
  const { x, y } = await lineOf(master)
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + WAY, y, { steps: 4 })
  await expect(master).not.toHaveAttribute('aria-valuenow', '30')
  await expect(page.getByText('Saved: 30%')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(master).toHaveAttribute('aria-valuenow', '30')
  await page.mouse.up()
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + WAY, y, { steps: 4 })
  await page.mouse.up()
  await expect(page.getByText(`Saved: ${await master.getAttribute('aria-valuenow')}%`)).toBeVisible()
  await expect(page.getByText('Saved: 30%')).toHaveCount(0)
})

test('the number dragged sideways moves the tile one to one', async ({ page }) => {
  await open(page, 'slider/Preview')
  const brightness = findSlider(page, 'Brightness')
  const { x } = await lineOf(brightness)
  const words = await page.getByText('62%', { exact: true }).boundingBox()
  const [left, top] = [(words?.x ?? 0) + 4, (words?.y ?? 0) + 8]
  await page.mouse.move(left, top)
  await page.mouse.down()
  await page.mouse.move(left - WAY, top, { steps: 5 })
  await settle(page)
  expect(Math.abs((await lineOf(brightness)).x - x + WAY)).toBeLessThan(PIXEL)
  await page.mouse.up()
  await expect(page.getByRole('textbox')).toHaveCount(0)
})


test('a number that the app refuses comes back when the hand lets go', async ({ page }) => {
  await open(page, 'slider/Limit')
  const pages = findSlider(page, 'Pages')
  const { x, y } = await lineOf(pages)
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + FAR, y, { steps: 6 })
  await page.mouse.up()
  await settle(page)
  await expect(pages).toHaveAttribute('aria-valuenow', '50')
  await page.keyboard.press('ArrowRight')
  await expect(pages).toHaveAttribute('aria-valuenow', '50')
})

test('no slider widens the page at its biggest number', async ({ page }) => {
  await open(page, 'slider/Extremes')
  for (const thing of await page.locator("[role='slider']:not([aria-disabled])").all()) await thing.press('End')
  await settle(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
})
