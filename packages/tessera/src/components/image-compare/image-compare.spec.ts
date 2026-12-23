import { expect, test, type Locator, type Page } from '@playwright/test'
import { test as onPhone } from '../../../test/browser/behavior/finger'
import { open } from '../../../test/browser/open'

type Box = { readonly x: number; readonly y: number; readonly width: number; readonly height: number }

const [FIRST, CLOSE] = [32, 1]

async function boxOf(thing: Locator): Promise<Box> {
  const box = await thing.boundingBox()
  if (!box) throw new Error('Nothing to measure')
  return box
}

function readEdge(page: Page): Promise<number> {
  return boxOf(page.locator("[data-share] > [data-part='window'] > [data-slot='photo']").first()).then(({ x, width }) => x + width)
}

function expectShare(page: Page, percent: number): Promise<void> {
  return expect(page.getByRole('slider').first()).toHaveAttribute('aria-valuenow', String(percent))
}

test('image compare brings the line to the pointer and leads it one to one, while both pictures stand', async ({ page }) => {
  await open(page, 'image-compare/Preview')
  await expectShare(page, FIRST)
  const frame = await boxOf(page.locator('[data-share]'))
  const images = page.locator('[data-share] img')
  const still = [await boxOf(images.first()), await boxOf(images.last())]
  const middle = frame.y + frame.height / 4
  await page.mouse.move(frame.x + frame.width * 0.75, middle)
  await page.mouse.down()
  await expect.poll(() => readEdge(page)).toBeCloseTo(frame.x + frame.width * 0.75, 0)
  await page.mouse.move(frame.x + frame.width * 0.6, middle, { steps: 4 })
  await expect.poll(() => readEdge(page)).toBeCloseTo(frame.x + frame.width * 0.6, 0)
  const [first, last] = [await boxOf(images.first()), await boxOf(images.last())]
  expect(Math.abs(first.x - (still[0]?.x ?? 0))).toBeLessThan(CLOSE)
  expect(Math.abs(last.x - (still[1]?.x ?? 0))).toBeLessThan(CLOSE)
  await page.mouse.up()
  await expectShare(page, 60)
  await expect(page.getByRole('slider')).toBeFocused()
})

test('image compare does not move when the grip is only clicked, and keeps the hand where it took the grip', async ({ page }) => {
  await open(page, 'image-compare/Preview')
  const frame = await boxOf(page.locator('[data-share]'))
  const grip = await boxOf(page.getByRole('slider'))
  const [x, y] = [grip.x + 6, grip.y + grip.height / 2]
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.up()
  await expectShare(page, FIRST)
  await page.mouse.down()
  await page.mouse.move(x + frame.width / 10, y, { steps: 4 })
  await page.mouse.up()
  await expectShare(page, FIRST + 10)
})

test('image compare gives the old share back on Escape and the first one on a double click', async ({ page }) => {
  await open(page, 'image-compare/Preview')
  const frame = await boxOf(page.locator('[data-share]'))
  await page.mouse.move(frame.x + frame.width * 0.75, frame.y + 10)
  await page.mouse.down()
  await expectShare(page, 75)
  await page.keyboard.press('Escape')
  await expectShare(page, FIRST)
  await page.mouse.up()
  await page.getByRole('slider').press('End')
  await expectShare(page, 100)
  await page.getByRole('slider').dblclick()
  await expectShare(page, FIRST)
})

for (const [dir, more, less] of [
  ['ltr', 'ArrowRight', 'ArrowLeft'],
  ['rtl', 'ArrowLeft', 'ArrowRight'],
] as const) {
  test(`image compare answers the keys of a slider, ${dir}`, async ({ page }) => {
    await open(page, 'image-compare/Preview', { dir })
    await page.getByRole('slider').focus()
    const before = await readEdge(page)
    await page.keyboard.press(more)
    await expectShare(page, FIRST + 1)
    await page.keyboard.press(`Shift+${more}`)
    await expectShare(page, FIRST + 11)
    await expect.poll(async () => Math.sign((await readEdge(page)) - before)).toBe(dir === 'ltr' ? 1 : -1)
    await page.keyboard.press(less)
    await expectShare(page, FIRST + 10)
    await page.keyboard.press('Home')
    await expectShare(page, 0)
  })
}

test('image compare keeps the whole grip in the picture at both ends and hides the line there', async ({ page }) => {
  await open(page, 'image-compare/Extremes')
  for (const name of ['Only the second page', 'Only the first page']) {
    const slider = page.getByRole('slider', { name })
    const place = page.locator('[data-share]').filter({ has: slider })
    const [frame, grip] = [await boxOf(place), await boxOf(slider)]
    expect(grip.x).toBeGreaterThan(frame.x)
    expect(grip.x + grip.width).toBeLessThan(frame.x + frame.width)
    await expect(place.locator("[data-part='line']")).toHaveCSS('opacity', '0')
  }
})

test('image compare says once where the hand let go', async ({ page }) => {
  await open(page, 'image-compare/Extremes')
  const place = page.locator('[data-share]').filter({ has: page.getByRole('slider', { name: 'A narrow page' }) })
  const frame = await boxOf(place)
  await page.mouse.move(frame.x + frame.width / 4, frame.y + 10)
  await page.mouse.down()
  await expect(page.getByText('Let go at 0%')).toBeVisible()
  await page.mouse.up()
  await expect(page.getByText('Let go at 25%')).toBeVisible()
})

test('image compare follows the app', async ({ page }) => {
  await open(page, 'image-compare/Controlled')
  await expectShare(page, 100)
  await page.getByRole('button', { name: 'Both' }).click()
  await expectShare(page, 50)
  await page.getByRole('button', { name: 'English' }).click()
  await expectShare(page, 0)
})

onPhone.describe('image compare under a finger', () => {
  onPhone.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium takes the touches of a test')

  onPhone('is led by a finger across, and a finger down the page leaves it alone', async ({ phone: { page, finger } }) => {
    await open(page, 'image-compare/Preview')
    const frame = await boxOf(page.locator('[data-share]'))
    const [x, y] = [frame.x + frame.width * 0.8, frame.y + frame.height / 4]
    await finger.down(x, y)
    await finger.move(x, y + 40)
    await finger.move(x, y + 80)
    await finger.up()
    await expectShare(page, FIRST)
    await page.evaluate(() => scrollTo(0, 0))
    await finger.down(x, y)
    await finger.move(x - 30, y)
    await finger.move(frame.x + frame.width / 2, y)
    await finger.up()
    await expectShare(page, 50)
  })
})
