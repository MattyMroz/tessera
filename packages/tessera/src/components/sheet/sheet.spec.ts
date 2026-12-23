import { expect, type Locator, type Page } from '@playwright/test'
import { test } from '../../../test/browser/behavior/finger'
import { open, type Axes } from '../../../test/browser/open'

const PHONE = { width: 390, height: 760 }

async function openDetails(page: Page, axes?: Axes): Promise<Locator> {
  await open(page, 'sheet/Preview', axes)
  await page.getByRole('button', { name: 'Chapter details' }).click()
  const sheet = page.getByRole('dialog', { name: 'Chapter 12' })
  await expect(sheet).toBeVisible()
  await stand(sheet)
  return sheet
}

async function stand(sheet: Locator): Promise<void> {
  await expect(sheet).toHaveCSS('translate', 'none')
}

async function edgesOf(sheet: Locator): Promise<{ readonly left: number; readonly right: number; readonly top: number; readonly bottom: number }> {
  return sheet.evaluate((panel) => {
    const { left, right, top, bottom } = panel.getBoundingClientRect()
    return { left, right: innerWidth - right, top, bottom: innerHeight - bottom }
  })
}

test('sheet says its name and its description and takes the focus inside', async ({ page }) => {
  const sheet = await openDetails(page)
  await expect(sheet).toHaveAccessibleDescription('24 pages, changed today at 14:20 by Ada.')
  await page.keyboard.press('Tab')
  await expect(sheet.locator(':focus')).toHaveCount(1)
})

test('sheet closes with Escape, its cross, an action and a click beside it, and gives the focus back', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Chapter details' })
  const ways = [
    () => page.keyboard.press('Escape'),
    () => page.getByRole('button', { name: 'Close' }).click(),
    () => page.getByRole('button', { name: 'Cancel' }).click(),
    () => page.mouse.click(5, 300),
  ]
  for (const close of ways) {
    const sheet = await openDetails(page)
    await close()
    await expect(sheet).toBeHidden()
    await expect(trigger).toBeFocused()
  }
})

test('sheet stands along the side it is told, and on the other one from right to left', async ({ page }) => {
  expect(await edgesOf(await openDetails(page))).toMatchObject({ right: 0, top: 0, bottom: 0 })
  expect(await edgesOf(await openDetails(page, { dir: 'rtl' }))).toMatchObject({ left: 0, top: 0, bottom: 0 })
})

test('sheet from the right stands at the bottom of a narrow window, and the one from the left stays at its side', async ({ page }) => {
  await page.setViewportSize(PHONE)
  const details = await edgesOf(await openDetails(page))
  expect(details).toMatchObject({ left: 0, right: 0, bottom: 0 })
  expect(details.top).toBeGreaterThan(64)
  await open(page, 'sheet/FromTheLeft')
  await page.getByRole('button', { name: 'Genres' }).click()
  const genres = page.getByRole('dialog', { name: 'Genres' })
  await stand(genres)
  const { right, ...glued } = await edgesOf(genres)
  expect(glued).toEqual({ left: 0, top: 0, bottom: 0 })
  expect(right).toBeGreaterThan(64)
})

test('sheet longer than the window scrolls its middle and keeps its title and its actions in sight', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 420 })
  await open(page, 'sheet/Long')
  await page.getByRole('button', { name: 'Notes' }).click()
  const sheet = page.getByRole('dialog')
  await expect(sheet).toBeVisible()
  await page.getByText('Page 14.').scrollIntoViewIfNeeded()
  await expect(page.getByText('Page 14.')).toBeInViewport()
  await expect(sheet.getByRole('heading')).toBeInViewport({ ratio: 1 })
  await expect(sheet.getByRole('button', { name: 'Done' })).toBeInViewport({ ratio: 1 })
})

test('sheet led by the app opens and tells the app when it closes', async ({ page }) => {
  await open(page, 'sheet/LedByTheApp')
  await page.getByRole('button', { name: 'Open from the app' }).click()
  await expect(page.getByRole('dialog', { name: 'Led by the app' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByText('Closed')).toBeVisible()
})

test.describe('sheet under a finger', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium takes the touches of a test')

  test('goes back after a short pull and closes after a long one', async ({ phone: { page, finger } }) => {
    await page.setViewportSize(PHONE)
    const sheet = await openDetails(page)
    const { top } = await edgesOf(sheet)
    const pull = async (way: number): Promise<void> => {
      await finger.down(120, Math.round(top + 24))
      for (let step = 1; step <= 10; step += 1) {
        await finger.move(120, Math.round(top + 24 + (way * step) / 10))
        await page.waitForTimeout(30)
      }
    }
    await pull(60)
    expect((await edgesOf(sheet)).top).toBeGreaterThan(top + 30)
    await page.waitForTimeout(200)
    await finger.up()
    await expect.poll(async () => Math.abs((await edgesOf(sheet)).top - top)).toBeLessThan(1)
    await pull(420)
    await finger.up()
    await expect(sheet).toBeHidden()
    await expect(page.getByRole('button', { name: 'Chapter details' })).toBeFocused()
  })

  test('from the side goes away sideways', async ({ phone: { page, finger } }) => {
    await page.setViewportSize(PHONE)
    await open(page, 'sheet/FromTheLeft')
    await page.getByRole('button', { name: 'Genres' }).tap()
    const sheet = page.getByRole('dialog', { name: 'Genres' })
    await stand(sheet)
    await finger.down(260, 40)
    for (let step = 1; step <= 8; step += 1) await finger.move(260 - step * 28, 40)
    await finger.up()
    await expect(sheet).toBeHidden()
  })
})
