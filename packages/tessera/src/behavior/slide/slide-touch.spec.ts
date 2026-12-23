import { expect, type Page } from '@playwright/test'
import { test } from '../../../test/browser/behavior/finger'
import { open } from '../../../test/browser/open'

type Track = { readonly left: number; readonly middle: number }

const LONG_PAGE = 'slider/Preview,slider/Extremes'
const FAR = 100

test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium takes the touches of a test')

async function findTrack(page: Page): Promise<Track> {
  const { x, y, height } = (await page.getByRole('slider', { name: 'Brightness' }).boundingBox()) ?? { x: 0, y: 0, height: 0 }
  return { left: Math.round(x), middle: Math.round(y + height / 2) }
}

test('a finger that scrolls the page over a slider changes nothing', async ({ phone: { page, finger } }) => {
  await open(page, LONG_PAGE)
  const { left, middle } = await findTrack(page)
  await finger.down(left + FAR, middle)
  for (let step = 1; step <= 8; step += 1) await finger.move(left + FAR, middle - step * 12)
  await finger.up()
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(20)
  await expect(page.getByRole('slider', { name: 'Brightness' })).toHaveAttribute('aria-valuenow', '62')
})

test('a finger moves the tile sideways, and a tap brings it under the finger', async ({ phone: { page, finger } }) => {
  await open(page, LONG_PAGE)
  const brightness = page.getByRole('slider', { name: 'Brightness' })
  const { left, middle } = await findTrack(page)
  await finger.down(left + FAR, middle)
  await expect(brightness).toHaveAttribute('aria-valuenow', '62')
  await finger.up()
  await expect(brightness).not.toHaveAttribute('aria-valuenow', '62')
  const tapped = Number(await brightness.getAttribute('aria-valuenow'))
  await finger.down(left + FAR, middle)
  for (let step = 1; step <= 6; step += 1) await finger.move(left + FAR + step * 15, middle)
  await finger.up()
  expect(Number(await brightness.getAttribute('aria-valuenow'))).toBeGreaterThan(tapped + 10)
})

test('one tap on the number opens it for typing', async ({ phone: { page, finger } }) => {
  await open(page, LONG_PAGE)
  const words = await page.getByText('62%', { exact: true }).boundingBox()
  await finger.down((words?.x ?? 0) + 8, (words?.y ?? 0) + 8)
  await finger.up()
  await expect(page.getByRole('textbox', { name: 'Brightness' })).toBeFocused()
})
