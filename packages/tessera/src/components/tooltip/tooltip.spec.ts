import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const AWAY = { x: 5, y: 395 }

function tipOf(page: Page): Locator {
  return page.locator("[role='tooltip'] [data-part='shown']")
}

function layerOf(page: Page): Locator {
  return page.locator("[data-block='layer'][data-place='tip']")
}

function named(page: Page, name: string): Locator {
  return page.getByRole('button', { name, exact: true })
}

test('waits under the first button, comes at once under the next and goes when the pointer leaves', async ({ page }) => {
  await open(page, 'tooltip/Preview')
  await named(page, 'Delete').hover()
  await page.waitForTimeout(250)
  await expect(tipOf(page)).toHaveCount(0)
  await expect(tipOf(page)).toHaveText('DeleteDel')
  await named(page, 'Mute').hover()
  await expect(tipOf(page)).toHaveText('MuteM', { timeout: 150 })
  await page.mouse.move(AWAY.x, AWAY.y)
  await expect(tipOf(page)).toHaveCount(0)
})

test('rides from one button to the next and lands under it', async ({ page }) => {
  await open(page, 'tooltip/Preview')
  await named(page, 'Delete').hover()
  await expect(tipOf(page)).toBeVisible()
  await named(page, 'Close').hover()
  await expect(layerOf(page)).toHaveAttribute('data-flying')
  await expect(layerOf(page)).not.toHaveAttribute('data-flying')
  const [button, tip] = await Promise.all([named(page, 'Close').boundingBox(), layerOf(page).boundingBox()])
  if (!button || !tip) throw new Error('Nothing to measure')
  expect(tip.x + tip.width / 2).toBeCloseTo(button.x + button.width / 2, 0)
  expect(tip.y - button.y - button.height).toBeCloseTo(8, 0)
})

test('does not ride to a thing in another place', async ({ page }) => {
  await open(page, 'tooltip/Preview,tooltip/Names')
  await named(page, 'Close').hover()
  await expect(tipOf(page)).toBeVisible()
  await page.getByRole('radio', { name: 'Left' }).hover()
  await expect(tipOf(page)).toHaveText('Left')
  await expect(layerOf(page)).not.toHaveAttribute('data-flying')
})

test('a click, Enter and Space hide it until the pointer or the focus comes back', async ({ page }) => {
  await open(page, 'tooltip/Preview')
  const mute = named(page, 'Mute')
  await mute.hover()
  await expect(tipOf(page)).toBeVisible()
  await mute.click()
  await page.waitForTimeout(600)
  await expect(tipOf(page)).toHaveCount(0)
  for (const key of ['Enter', 'Space']) {
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')
    await expect(tipOf(page)).toHaveText('MuteM')
    await page.keyboard.press(key)
    await expect(tipOf(page)).toHaveCount(0)
  }
})

test('the keyboard shows it at once and Escape hides it without closing the window behind it', async ({ page }) => {
  await open(page, 'dialog/Preview')
  await named(page, 'New project').click()
  const close = named(page, 'Close')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Shift+Tab')
  while (!(await close.evaluate((button) => button === document.activeElement))) await page.keyboard.press('Shift+Tab')
  await expect(tipOf(page)).toHaveText('Close')
  await page.keyboard.press('Escape')
  await expect(tipOf(page)).toHaveCount(0)
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('a control with only a sign says its name', async ({ page }) => {
  await open(page, 'tooltip/Names')
  await page.getByRole('radio', { name: 'In the middle of the line' }).hover()
  await expect(tipOf(page)).toHaveText('In the middle of the line')
})

test('a label that is cut is shown whole over its control', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 })
  await open(page, 'button/Extremes')
  const long = page.getByRole('button').filter({ hasText: 'https://' })
  await long.hover()
  await expect(tipOf(page)).toHaveText(await long.innerText())
  const [button, tip] = await Promise.all([long.boundingBox(), layerOf(page).boundingBox()])
  if (!button || !tip) throw new Error('Nothing to measure')
  expect(button.y - tip.y - tip.height).toBeCloseTo(8, 0)
})

test('gives its words and its keys to readers', async ({ page }) => {
  await open(page, 'tooltip/Preview')
  const copy = named(page, 'Copy link')
  await expect(copy).toHaveAttribute('aria-description', 'Copy link')
  await expect(copy).toHaveAttribute('aria-keyshortcuts', 'Control+Shift+C')
})

test('a thing that goes away takes nothing with it, whether its tooltip waits or stands', async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(String(error)))
  for (const time of [100, 250, 380, 700]) {
    await open(page, 'popups/Leaving')
    await named(page, 'Remove').hover()
    await page.waitForTimeout(time)
    await page.evaluate(() => dispatchEvent(new Event('leave')))
    await expect(named(page, 'Remove')).toHaveCount(0)
    await page.waitForTimeout(600)
    await expect(page.getByText('The app stands'), `gone after ${time} ms`).toBeVisible()
    await expect(tipOf(page)).toHaveCount(0)
  }
  expect(problems).toEqual([])
})

test('stands on the side it was given and passes to the other when there is no room', async ({ page }) => {
  await open(page, 'tooltip/Sides')
  const leaveRoom = (padding: string) => page.locator('#root').evaluate((root, size) => root.style.setProperty('padding', size), padding)
  await leaveRoom('120px')
  for (const [name, side] of [
    ['Right', 'right'],
    ['Bottom', 'bottom'],
    ['Left', 'left'],
    ['Top', 'top'],
  ] as const) {
    await named(page, name).hover()
    await expect(layerOf(page), name).toHaveAttribute('data-side', side)
  }
  await leaveRoom('0')
  await page.mouse.move(AWAY.x, AWAY.y)
  await expect(tipOf(page)).toHaveCount(0)
  await named(page, 'Top').hover()
  await expect(layerOf(page)).toHaveAttribute('data-side', 'bottom')
})
