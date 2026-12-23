import { expect, type Page } from '@playwright/test'
import { test } from '../../test/browser/behavior/finger'
import { openScene } from '../../test/browser/behavior/open-scene'

const LONGER_THAN_THE_WAIT = 220

test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium takes the touches of a test')

async function readLog(page: Page): Promise<readonly string[]> {
  return page.locator('#log li').allTextContents()
}

async function findRow(page: Page, index: number): Promise<{ readonly x: number; readonly y: number }> {
  const { x, y } = (await page.locator(`#row-${index}`).boundingBox()) ?? { x: 0, y: 0 }
  return { x: Math.round(x + 120), y: Math.round(y + 20) }
}

test('a finger that moves at once scrolls the list and drags nothing', async ({ phone: { page, finger } }) => {
  await openScene(page, 'drag')
  const { x, y } = await findRow(page, 2)
  await finger.down(x, y)
  for (let step = 1; step <= 8; step += 1) await finger.move(x, y - step * 10)
  await finger.up()
  await expect.poll(() => page.locator('#view').evaluate((view) => view.scrollTop)).toBeGreaterThan(20)
  expect((await readLog(page)).filter((line) => line.startsWith('view'))).toEqual([])
})

test('a finger that rests first drags and does not scroll the list', async ({ phone: { page, finger } }) => {
  await openScene(page, 'drag')
  const { x, y } = await findRow(page, 2)
  await finger.down(x, y)
  await page.waitForTimeout(LONGER_THAN_THE_WAIT)
  for (let step = 1; step <= 4; step += 1) await finger.move(x + step, y - step * 15)
  await finger.up()
  const log = await readLog(page)
  expect(log[0]).toBe(`view starts at ${x}`)
  expect(log).toContain(`view moves to ${x + 4}`)
  expect(log.at(-1)).toBe('view released')
  expect(await page.locator('#view').evaluate((view) => view.scrollTop)).toBe(0)
})

test('a short tap is a click', async ({ phone: { page, finger } }) => {
  await openScene(page, 'drag')
  const { x, y } = await findRow(page, 2)
  await finger.down(x, y)
  await finger.up()
  await page.waitForTimeout(LONGER_THAN_THE_WAIT)
  expect(await readLog(page)).toEqual(['click on Row 2inner'])
})

test('a finger drags a handle that never scrolls from its first touch', async ({ phone: { page, finger } }) => {
  await openScene(page, 'drag')
  await finger.down(70, 40)
  await finger.move(120, 200)
  await finger.up()
  await expect(page.locator('#slider')).toHaveText('50')
  expect((await readLog(page)).filter((line) => line.startsWith('slider'))).toEqual(['slider starts', 'slider released at 50'])
})
