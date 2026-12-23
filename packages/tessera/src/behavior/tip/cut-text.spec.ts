import { expect, test, type Locator, type Page } from '@playwright/test'
import { openScene } from '../../../test/browser/behavior/open-scene'

const LONG = 'A name that is rather long for its place'

function shown(page: Page): Locator {
  return page.locator('#shown')
}

test('the whole control shows its cut label and a label that fits shows nothing', async ({ page }) => {
  await openScene(page, 'cut-text')
  for (const place of ['#long span', '#long i', '#long']) {
    await page.locator(place).hover({ position: place === '#long' ? { x: 2, y: 2 } : { x: 4, y: 4 } })
    await expect(shown(page)).toHaveText(`long: ${LONG}`)
  }
  await page.locator('#short').hover()
  await expect(shown(page)).toHaveText('')
})

test('a label that loses less than half a pixel is cut and one that fits exactly is not', async ({ page }) => {
  await openScene(page, 'cut-text')
  const button = page.locator('#exact')
  const width = await button.evaluate((element) => element.getBoundingClientRect().width)
  for (const [less, text] of [
    [0, ''],
    [0.3, `exact: ${LONG}`],
  ] as const) {
    await page.locator('#short').hover()
    await button.evaluate((element, size) => element.style.setProperty('width', `${size}px`), width - less)
    await button.hover()
    await expect(shown(page)).toHaveText(text)
  }
})

test('text of several lines, a value and a hint are read too, but never a secret or a value that is being written', async ({ page }) => {
  await openScene(page, 'cut-text')
  for (const [place, text] of [
    ['#lines b', `lines: ${LONG}, so long that it takes three lines or even more of them`],
    ['#few', ''],
    ['#value', `value: ${LONG}, written`],
    ['#fits', ''],
    ['#hint', `hint: ${LONG}, asked for`],
    ['#brief', ''],
    ['#secret', ''],
    ['#swap', `swap: ${LONG}`],
  ] as const) {
    await page.locator(place).hover()
    await expect(shown(page), place).toHaveText(text)
  }
  await page.locator('#value').focus()
  await page.locator('#value').hover()
  await expect(shown(page)).toHaveText('')
})

test('a control inside another one answers only for itself', async ({ page }) => {
  await openScene(page, 'cut-text')
  await page.locator('#row').hover({ position: { x: 14, y: 16 } })
  await expect(shown(page)).toHaveText(`row: ${LONG}, in a row`)
  await page.locator('#row .action').hover()
  await expect(shown(page)).toHaveText('')
  await page.locator('#child').hover()
  await expect(shown(page)).toHaveText(`child: ${LONG}, a child`)
  await page.locator('#parent i').hover()
  await expect(shown(page)).toHaveText('')
})

test('the label of a disabled control is read as well', async ({ page }) => {
  await openScene(page, 'cut-text')
  await page.locator('#disabled span').hover({ force: true })
  await expect(shown(page)).toHaveText(`disabled: ${LONG}, disabled`)
})

test('a pointer asks only the few places that can be cut, however deep it is and however wide the row', async ({ page }) => {
  await openScene(page, 'cut-text')
  for (const place of ['#deep', '#cells']) {
    await page.locator(place).hover()
    await expect(page.locator('#reads'), place).toHaveText(/^[012]$/)
  }
})

test('a press hides the text until the pointer comes back and a pointer that leaves the page hides it', async ({ page }) => {
  await openScene(page, 'cut-text')
  await page.locator('#long span').hover()
  await page.mouse.down()
  await expect(shown(page)).toHaveText('')
  await page.mouse.up()
  await page.locator('#long i').hover()
  await expect(shown(page)).toHaveText('')
  await page.locator('#short').hover()
  await page.locator('#long i').hover()
  await expect(shown(page)).toHaveText(`long: ${LONG}`)
  await page.evaluate(() => document.body.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' })))
  await expect(shown(page)).toHaveText('')
  await expect(page.locator('#clicks')).toHaveText('long')
})

test('a pointer that carries something reads nothing and a page without a reader is left alone', async ({ page }) => {
  await openScene(page, 'cut-text')
  await page.locator('#short').hover()
  await page.mouse.down()
  await page.locator('#long').hover()
  await expect(shown(page)).toHaveText('')
  await page.mouse.up()
  await page.evaluate(() => dispatchEvent(new Event('stop')))
  await page.locator('#lines').hover()
  await expect(shown(page)).toHaveText('')
})
