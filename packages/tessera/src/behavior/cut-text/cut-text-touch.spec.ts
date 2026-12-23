import { expect, type Page } from '@playwright/test'
import { test, type Finger } from '../../../test/browser/behavior/finger'
import { openScene } from '../../../test/browser/behavior/open-scene'

const LONG = 'A name that is rather long for its place'
const HOLD = 520

test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium takes the touches of a real finger')

async function touch(page: Page, finger: Finger, place: string, time: number): Promise<{ readonly x: number; readonly y: number }> {
  const box = await page.locator(place).boundingBox()
  if (!box) throw new Error(`No ${place}`)
  const point = { x: box.x + 20, y: box.y + box.height / 2 }
  await finger.down(point.x, point.y)
  await page.waitForTimeout(time)
  return point
}

test('a finger that rests on a control reads its cut label and does not press the control', async ({ phone: { page, finger } }) => {
  await openScene(page, 'cut-text')
  await touch(page, finger, '#long', HOLD)
  await expect(page.locator('#shown')).toHaveText(`long: ${LONG}`)
  await finger.up()
  await page.waitForTimeout(100)
  await expect(page.locator('#shown')).toHaveText(`long: ${LONG}`)
  await expect(page.locator('#clicks')).toHaveText('')
  await touch(page, finger, '#short', 40)
  await finger.up()
  await expect(page.locator('#shown')).toHaveText('')
  await expect(page.locator('#clicks')).toHaveText('short')
})

test('a short touch presses and reads nothing', async ({ phone: { page, finger } }) => {
  await openScene(page, 'cut-text')
  await touch(page, finger, '#long', 40)
  await finger.up()
  await expect(page.locator('#clicks')).toHaveText('long')
  await page.waitForTimeout(HOLD)
  await expect(page.locator('#shown')).toHaveText('')
})

test('a finger that moves reads nothing and hides what it read', async ({ phone: { page, finger } }) => {
  await openScene(page, 'cut-text')
  const start = await touch(page, finger, '#long', 40)
  await finger.move(start.x + 12, start.y)
  await page.waitForTimeout(HOLD)
  await expect(page.locator('#shown')).toHaveText('')
  await finger.up()
  const again = await touch(page, finger, '#long', HOLD)
  await expect(page.locator('#shown')).toHaveText(`long: ${LONG}`)
  await finger.move(again.x + 12, again.y)
  await expect(page.locator('#shown')).toHaveText('')
  await finger.up()
})

test('a thing in hand is carried and not read', async ({ phone: { page, finger } }) => {
  await openScene(page, 'cut-text')
  await touch(page, finger, '#held', HOLD)
  await expect(page.locator('#shown')).toHaveText('')
  await finger.up()
})
