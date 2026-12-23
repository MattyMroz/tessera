import { expect, test, type Page } from '@playwright/test'
import { openScene } from '../../test/browser/behavior/open-scene'

async function readLog(page: Page): Promise<readonly string[]> {
  return page.locator('#log li').allTextContents()
}

async function pressSlider(page: Page): Promise<void> {
  await openScene(page, 'drag')
  await page.mouse.move(70, 40)
  await page.mouse.down()
}

test('a drag starts with the press, follows the pointer over the whole page and ends released', async ({ page }) => {
  await pressSlider(page)
  await expect(page.locator('#slider')).toHaveText('30')
  await page.mouse.move(120, 300)
  await expect(page.locator('#slider')).toHaveText('50')
  await page.mouse.move(900, 600)
  await page.mouse.up()
  await page.mouse.move(40, 40)
  await expect(page.locator('#slider')).toHaveText('100')
  expect((await readLog(page)).slice(0, 2)).toEqual(['slider starts', 'slider released at 100'])
})

for (const [loss, lose] of [
  ['the browser takes the pointer', (page: Page) => page.evaluate(() => document.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 1 })))],
  ['the window loses its focus', (page: Page) => page.evaluate(() => window.dispatchEvent(new Event('blur')))],
  ['the button went up unseen', (page: Page) => page.evaluate(() => document.dispatchEvent(new PointerEvent('pointermove', { pointerId: 1, buttons: 0, button: -1 })))],
  ['Escape gives it back', (page: Page) => page.keyboard.press('Escape')],
  ['its element goes away', (page: Page) => page.evaluate(() => window.dispatchEvent(new Event('stop')))],
] as const) {
  test(`a drag is lost when ${loss} and nothing moves any more`, async ({ page }) => {
    await pressSlider(page)
    await lose(page)
    await page.mouse.move(180, 40)
    expect(await readLog(page)).toEqual(['slider starts', 'slider lost at 30'])
    await expect(page.locator('#slider')).toHaveText('30')
  })
}

test('a drag lost once starts again with the next press', async ({ page }) => {
  await pressSlider(page)
  await page.evaluate(() => window.dispatchEvent(new Event('blur')))
  await page.mouse.up()
  await page.mouse.down()
  await page.mouse.up()
  expect((await readLog(page)).filter((line) => line.startsWith('slider'))).toEqual(['slider starts', 'slider lost at 30', 'slider starts', 'slider released at 30'])
})

test('another button and another pointer start and move nothing', async ({ page }) => {
  await openScene(page, 'drag')
  await page.mouse.move(70, 40)
  await page.mouse.down({ button: 'right' })
  await page.mouse.up({ button: 'right' })
  expect(await readLog(page)).toEqual([])
  await page.mouse.down()
  await page.evaluate(() => document.dispatchEvent(new PointerEvent('pointermove', { pointerId: 7, buttons: 1, clientX: 180 })))
  await page.evaluate(() => document.dispatchEvent(new PointerEvent('pointerup', { pointerId: 7 })))
  await expect(page.locator('#slider')).toHaveText('30')
  expect(await readLog(page)).toEqual(['slider starts'])
})

test('a press that stays within the slop is a click and a longer way is a drag without a click', async ({ page }) => {
  await openScene(page, 'drag')
  const { x, y } = (await page.locator('#row-0 a').boundingBox()) ?? { x: 0, y: 0 }
  await page.mouse.move(x + 10, y + 8)
  await page.mouse.down()
  await page.mouse.move(x + 13, y + 8)
  await page.mouse.up()
  expect(await readLog(page)).toEqual(['click on Row 0'])
  await page.mouse.move(x + 10, y + 8)
  await page.mouse.down()
  await page.mouse.move(x + 40, y + 8)
  await page.mouse.move(x + 60, y + 8)
  await page.mouse.up()
  expect((await readLog(page)).slice(1)).toEqual([`view starts at ${x + 10}`, `view moves to ${x + 40}`, `view moves to ${x + 60}`, 'view released'])
  await page.mouse.click(x + 10, y + 8)
  expect((await readLog(page)).at(-1)).toBe('click on Row 0')
})

test('a drag given back with Escape makes no click when the button goes up, and the keyboard still clicks', async ({ page }) => {
  await openScene(page, 'drag')
  const { x, y } = (await page.locator('#row-0 a').boundingBox()) ?? { x: 0, y: 0 }
  await page.mouse.move(x + 10, y + 8)
  await page.mouse.down()
  await page.mouse.move(x + 40, y + 8)
  await page.keyboard.press('Escape')
  await page.locator('#outside').press('Enter')
  await page.mouse.up()
  expect((await readLog(page)).slice(2)).toEqual(['view lost', 'key Enter', 'click on outside'])
})

test('a drag inside another one belongs to the inner handle and a refused start leaves the click alone', async ({ page }) => {
  await openScene(page, 'drag')
  const { x, y } = (await page.locator('#row-1 .inner').boundingBox()) ?? { x: 0, y: 0 }
  await page.mouse.move(x + 5, y + 8)
  await page.mouse.down()
  await page.mouse.move(x + 25, y + 8)
  await page.mouse.up()
  expect(await readLog(page)).toEqual([`inner starts at ${x + 5}`, `inner moves to ${x + 25}`, 'inner released'])
  await page.keyboard.down('Shift')
  await page.mouse.move(x + 5, y + 8)
  await page.mouse.down()
  await page.mouse.move(x + 25, y + 8)
  await page.mouse.up()
  await page.keyboard.up('Shift')
  expect((await readLog(page)).slice(3)).toEqual(['key Shift', 'click on inner'])
})

test('Escape during a drag is not heard by the page and Alt does not open the menu of the browser', async ({ page }) => {
  await pressSlider(page)
  await page.evaluate(() =>
    document.addEventListener('keydown', ({ key, defaultPrevented }) => document.body.setAttribute(`data-${key.toLowerCase()}`, String(defaultPrevented))),
  )
  await page.keyboard.press('Alt')
  await page.keyboard.press('Escape')
  await expect(page.locator('body')).toHaveAttribute('data-alt', 'true')
  await expect(page.locator('body')).not.toHaveAttribute('data-escape')
  await page.keyboard.press('Escape')
  await expect(page.locator('body')).toHaveAttribute('data-escape', 'false')
})
