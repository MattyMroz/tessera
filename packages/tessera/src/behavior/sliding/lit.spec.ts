import { expect, test, type Locator, type Page } from '@playwright/test'
import { openScene } from '../../../test/browser/behavior/open-scene'
import { finishAll, listMarks, readBox } from '../../../test/browser/behavior/pill'

function row(page: Page, name: string): Locator {
  return page.locator('#list button', { hasText: name })
}

async function listLit(page: Page): Promise<readonly string[]> {
  return (await listMarks(page)).filter((text) => text.startsWith('data-lit'))
}

test('the highlight stays on the last row in a gap, on a line, on a title and on a disabled row', async ({ page }) => {
  await openScene(page, 'sliding')
  await row(page, 'Duplicate').hover()
  expect(await listLit(page)).toEqual(['data-lit on Duplicate'])
  const { x, y, height } = await readBox(row(page, 'Duplicate'))
  await page.mouse.move(x + 20, y + height + 1)
  expect(await listLit(page)).toEqual(['data-lit on Duplicate'])
  await page.locator('#list hr').hover()
  expect(await listLit(page)).toEqual(['data-lit on Duplicate'])
  await page.getByRole('presentation').hover()
  expect(await listLit(page)).toEqual(['data-lit on Duplicate'])
  await row(page, 'Export').hover()
  await row(page, 'Print').hover({ force: true })
  expect(await listLit(page)).toEqual(['data-lit on Export'])
})

test('a finger lights nothing', async ({ page }) => {
  await openScene(page, 'sliding')
  await row(page, 'Rename').dispatchEvent('pointerover', { pointerType: 'touch', bubbles: true })
  expect(await listLit(page)).toEqual([])
  await row(page, 'Rename').dispatchEvent('pointerover', { pointerType: 'mouse', bubbles: true })
  expect(await listLit(page)).toEqual(['data-lit on Rename'])
})

test('the keyboard takes the highlight and a resting mouse takes it back only when it moves', async ({ page }) => {
  await openScene(page, 'sliding')
  await row(page, 'New page').hover()
  await page.keyboard.press('Shift')
  await row(page, 'Duplicate').focus()
  expect(await listLit(page)).toEqual(['data-lit on Duplicate'])
  await row(page, 'Rename').dispatchEvent('pointerover', { pointerType: 'mouse', bubbles: true })
  expect(await listLit(page)).toEqual(['data-lit on Duplicate'])
  const { x, y } = await readBox(row(page, 'Rename'))
  await page.mouse.move(x + 30, y + 10)
  expect(await listLit(page)).toEqual(['data-lit on Rename'])
  await page.mouse.move(1, 1)
  expect(await listLit(page)).toEqual(['data-lit on Duplicate'])
  await row(page, 'Duplicate').evaluate((element) => element instanceof HTMLElement && element.blur())
  await finishAll(page)
  expect(await listLit(page)).toEqual([])
})

test('a pressed arrow flies the highlight and a held one stands it on every next row at once', async ({ page }) => {
  await openScene(page, 'sliding')
  await page.keyboard.press('Shift')
  await row(page, 'New page').focus()
  await page.keyboard.down('ArrowDown')
  expect(await listMarks(page)).toEqual(['data-flying on hover', 'data-flown=lit on Rename', 'data-lit on Rename'])
  await page.keyboard.down('ArrowDown')
  expect(await listMarks(page)).toEqual(['data-lit on Duplicate'])
  await page.keyboard.down('ArrowDown')
  expect(await listMarks(page)).toEqual(['data-lit on Move'])
  await page.keyboard.up('ArrowDown')
  await page.keyboard.press('ArrowUp')
  expect(await listMarks(page)).toEqual(['data-flying on hover', 'data-flown=lit on Duplicate', 'data-lit on Duplicate'])
})

test('a list that highlights its rows itself never gets a second highlight', async ({ page }) => {
  await openScene(page, 'sliding')
  await row(page, 'New page').hover()
  await row(page, 'Duplicate').evaluate((element) => element.setAttribute('data-highlighted', ''))
  expect(await listLit(page)).toEqual([])
  expect(await listMarks(page)).toEqual(['data-flying on hover', 'data-flown=lit on Duplicate'])
  await row(page, 'Rename').hover()
  expect(await listLit(page)).toEqual([])
})
