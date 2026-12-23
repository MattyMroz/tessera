import { expect, type Page } from '@playwright/test'
import { test } from '../../test/browser/behavior/finger'
import { openScene } from '../../test/browser/behavior/open-scene'
import { sendPointer } from '../../test/browser/behavior/pointer'

async function openHeld(page: Page): Promise<void> {
  await page.clock.install({ time: 0 })
  await openScene(page, 'hold')
  await page.clock.pauseAt(1000)
}

async function expectValue(page: Page, value: string, settled: string): Promise<void> {
  await expect(page.locator('#value')).toHaveText(value)
  await expect(page.locator('#settled')).toHaveText(settled)
}

test('a pressed button steps at once, after the wait it repeats and it settles once at the end', async ({ page }) => {
  await openHeld(page)
  await page.locator('#more').hover()
  await page.mouse.down()
  await expectValue(page, '6', '')
  await page.clock.runFor(399)
  await expectValue(page, '6', '')
  await page.clock.runFor(1)
  await expectValue(page, '7', '')
  await page.clock.runFor(120)
  await expectValue(page, '9', '')
  await page.mouse.up()
  await expectValue(page, '9', '9')
  await page.clock.runFor(1000)
  await expectValue(page, '9', '9')
})

test('a held button stops at the end of the range', async ({ page }) => {
  await openHeld(page)
  await page.locator('#less').hover()
  await page.mouse.down()
  await page.clock.runFor(5000)
  await expectValue(page, '0', '')
  await expect(page.locator('#asked')).toHaveText('6')
  await page.mouse.up()
  await expectValue(page, '0', '0')
  await page.locator('#less').click()
  await expectValue(page, '0', '0')
})

test('a pointer that leaves the button pauses the steps and goes on when it is back', async ({ page }) => {
  await openHeld(page)
  await page.locator('#more').hover()
  await page.mouse.down()
  await page.clock.runFor(400)
  await page.mouse.move(400, 300)
  await page.clock.runFor(1000)
  await expectValue(page, '7', '')
  await page.locator('#more').hover()
  await page.clock.runFor(60)
  await expectValue(page, '8', '')
  await page.mouse.move(400, 300)
  await page.mouse.up()
  await expectValue(page, '8', '8')
  await page.locator('#more').hover()
  await page.clock.runFor(1000)
  await expectValue(page, '8', '8')
})

test('a window that loses its focus, a pointer that is taken away and an element that goes away end the hold', async ({ page }) => {
  await openHeld(page)
  const send = (name: string) => page.evaluate((type) => window.dispatchEvent(new Event(type)), name)
  for (const [lose, value, settled] of [
    [() => send('blur'), '6', '6'],
    [() => sendPointer(page, 'pointercancel', {}), '7', '6 7'],
    [() => send('stop'), '8', '6 7 8'],
  ] as const) {
    await page.locator('#more').hover()
    await page.mouse.down()
    await lose()
    await page.clock.runFor(1000)
    await expectValue(page, value, settled)
    await page.mouse.up()
    await expectValue(page, value, settled)
  }
})

test('the keyboard steps once for a click and Shift goes with every step', async ({ page }) => {
  await openHeld(page)
  await page.locator('#more').press('Enter')
  await expectValue(page, '6', '6')
  await page.locator('#more').press('Shift+Enter')
  await expectValue(page, '9', '6 9')
  await page.locator('#less').click({ modifiers: ['Shift'] })
  await expectValue(page, '6', '6 9 6')
})

test('the other button opens the menu of the browser and steps nothing', async ({ page }) => {
  await openHeld(page)
  await page.locator('#more').click({ button: 'right' })
  await expectValue(page, '5', '')
  await expect(page.locator('body')).toHaveAttribute('data-menu', 'open')
})

test.describe('with a finger', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium takes the touches of a test')

  test('a tap steps when it ends, a rest repeats and a scroll steps nothing', async ({ phone: { page, finger } }) => {
    await openHeld(page)
    const { x, y, width } = (await page.locator('#more').boundingBox()) ?? { x: 0, y: 0, width: 0 }
    await finger.down(x + width / 2, y + 20)
    await expectValue(page, '5', '')
    await finger.up()
    await expectValue(page, '6', '6')
    await finger.down(x + width / 2, y + 20)
    await page.clock.runFor(460)
    await expectValue(page, '8', '6')
    await finger.up()
    await expectValue(page, '8', '6 8')
    await finger.down(x + width / 2, y + 20)
    for (let step = 1; step <= 8; step += 1) await finger.move(x + width / 2, y + 20 - step * 12)
    await finger.up()
    await page.clock.runFor(1000)
    await expectValue(page, '8', '6 8')
  })
})
