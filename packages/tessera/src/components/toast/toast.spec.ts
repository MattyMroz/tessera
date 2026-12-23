import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const STAY = 5000
const LEAVE = 400

function shown(page: Page): Locator {
  return page.locator('[data-stack] > [data-part="content"]:not([data-ending-style])')
}

function named(page: Page, name: string): Locator {
  return page.getByRole('button', { name, exact: true })
}

function crossOf(toast: Locator): Locator {
  return toast.locator('[data-square]')
}

async function show(page: Page, ...names: readonly string[]): Promise<void> {
  for (const name of names) await named(page, name).click()
}

async function drag(page: Page, toast: Locator, way: number): Promise<void> {
  const box = await toast.boundingBox()
  if (!box) throw new Error('Nothing to drag')
  const [x, y] = [box.x + 60, box.y + box.height / 2]
  await page.mouse.move(x, y)
  await page.mouse.down()
  for (let step = 1; step <= 8; step += 1) {
    await page.mouse.move(x + (way * step) / 8, y)
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)))
  }
  await page.mouse.up()
}

test('toast runs its action and goes away with it, and its cross only closes it', async ({ page }) => {
  await open(page, 'toast/Preview')
  await show(page, 'Delete')
  await expect(page.getByText('Chapter 12 is in the trash.')).toBeVisible()
  await named(page, 'Undo').click()
  await expect(page.getByText('Chapter 12 is in the library.')).toBeVisible()
  await expect(shown(page)).toHaveCount(0)
  await show(page, 'Delete')
  await crossOf(shown(page)).click()
  await expect(shown(page)).toHaveCount(0)
  await expect(page.getByText('Chapter 12 is in the trash.')).toBeVisible()
})

test('toast goes away by itself, but not under the pointer', async ({ page }) => {
  await page.clock.install()
  await open(page, 'toast/Preview')
  await show(page, 'Save')
  await shown(page).hover()
  await page.clock.runFor(STAY * 2)
  await expect(shown(page)).toHaveCount(1)
  await page.mouse.move(5, 300)
  await page.clock.runFor(STAY + LEAVE)
  await expect(shown(page)).toHaveCount(0)
})

test('toast about an error stays until it is closed and is read at once', async ({ page }) => {
  await page.clock.install()
  await open(page, 'toast/Tones')
  await show(page, 'Danger')
  await expect(page.getByRole('alert')).toContainText('Chapter 12 is not saved')
  await page.clock.runFor(STAY * 4)
  await expect(shown(page)).toHaveCount(1)
  await crossOf(shown(page)).click()
  await expect(shown(page)).toHaveCount(0)
})

test('toast that waits stays and turns into its answer', async ({ page }) => {
  await page.clock.install()
  await open(page, 'toast/Preview')
  await show(page, 'Export')
  await expect(shown(page)).toContainText('Exporting 24 pages')
  await page.clock.runFor(1700)
  await expect(shown(page)).toHaveCount(1)
  await expect(shown(page)).toContainText('chapter-12.zip, 48 MB')
  await page.clock.runFor(STAY + LEAVE)
  await expect(shown(page)).toHaveCount(0)
})

test('three toasts are seen, an older one waits out of reach', async ({ page }) => {
  await open(page, 'toast/Tones')
  await show(page, 'Success', 'Info', 'Warning', 'Danger')
  await expect(shown(page)).toHaveCount(4)
  await expect(page.locator('[data-stack] > [inert]')).toHaveText(/Invite sent/)
  await expect(page.locator('[data-stack] > [inert]')).toHaveCSS('opacity', '0')
  await crossOf(shown(page).first()).click()
  await expect(page.locator('[data-stack] > [inert]')).toHaveCount(0)
})

test('older toasts peek out behind the newest one and stand apart under the pointer', async ({ page }) => {
  await open(page, 'toast/Tones')
  await show(page, 'Success', 'Warning', 'Info')
  const boxes = (): Promise<{ readonly top: number; readonly bottom: number }[]> =>
    shown(page).evaluateAll((toasts) =>
      toasts.map((toast) => {
        const { top, bottom } = toast.getBoundingClientRect()
        return { top, bottom }
      }),
    )
  const peeks = async (): Promise<number[]> => (await boxes()).slice(1).map(({ top }, index, all) => Math.round((index === 0 ? newest.top : (all[index - 1]?.top ?? 0)) - top))
  await expect(shown(page).nth(2)).toHaveCSS('scale', '0.9')
  const [newest = { top: 0, bottom: 0 }] = await boxes()
  expect(await peeks()).toEqual([8, 8])
  await shown(page).first().hover()
  await expect(shown(page).nth(2)).toHaveCSS('scale', '1')
  const apart = async (): Promise<number[]> => (await boxes()).slice(1).map(({ bottom }, index, all) => Math.round((index === 0 ? newest.top : (all[index - 1]?.top ?? 0)) - bottom))
  await expect.poll(apart).toEqual([8, 8])
})

test('toast goes with a pull to the side and comes back after a short one', async ({ page }) => {
  await open(page, 'toast/Preview')
  await show(page, 'Save')
  await expect(shown(page)).toHaveCSS('translate', '0px')
  await drag(page, shown(page), 24)
  await expect(shown(page)).toHaveCSS('transform', 'none')
  await expect(shown(page)).toHaveCount(1)
  await drag(page, shown(page), 140)
  await expect(shown(page)).toHaveCount(0)
})

test('F6 goes to the toasts, Escape closes one, and the focus goes on to the next and then back', async ({ page }) => {
  await open(page, 'toast/Tones')
  await show(page, 'Success', 'Danger')
  await page.keyboard.press('F6')
  await page.keyboard.press('Tab')
  await expect(shown(page).first()).toBeFocused()
  await expect(shown(page).first()).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Escape')
  await expect(shown(page)).toHaveCount(1)
  await expect(shown(page)).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(shown(page)).toHaveCount(0)
  await expect(named(page, 'Danger')).toBeFocused()
})

test('toast stands at the bottom of a phone, near its edges', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 })
  await open(page, 'toast/Preview')
  await show(page, 'Save')
  await expect(shown(page)).toHaveCSS('translate', '0px')
  expect(await shown(page).boundingBox()).toEqual({ x: 8, y: 652, width: 374, height: 40 })
})

test('toast over an open window closes only itself', async ({ page }) => {
  await open(page, 'dialog/Preview,toast/Preview')
  await show(page, 'Save', 'New project')
  const dialog = page.getByRole('dialog', { name: 'New project' })
  await expect(dialog).toBeVisible()
  await crossOf(shown(page)).click()
  await expect(shown(page)).toHaveCount(0)
  await expect(dialog).toBeVisible()
})
