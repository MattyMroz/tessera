import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const NEAR = 8
const WINDOW = { width: 560, height: 480 }
const HERE = "[data-block='layer'] > [data-part='content']:not([inert])"

function named(page: Page, name: string): Locator {
  return page.getByRole('button', { name, exact: true })
}

function affixed(page: Page, name: string): Locator {
  return page.locator(HERE).getByRole('button', { name, exact: true })
}

async function readBox(thing: Locator): Promise<{ readonly right: number; readonly top: number; readonly bottom: number }> {
  return thing.evaluate((element) => {
    const { right, top, bottom } = element.getBoundingClientRect()
    return { right, top, bottom }
  })
}

async function scrollTo(page: Page, top: number): Promise<void> {
  await page.evaluate((place) => window.scrollTo(0, place), top)
}

test.beforeEach(({ page }) => page.setViewportSize(WINDOW))

for (const width of [560, 320]) {
  test(`affix stands near the corner of a window of ${width}px, and over a bar that is there, to the end of the page`, async ({ page }) => {
    await page.setViewportSize({ width, height: WINDOW.height })
    await open(page, 'affix/OverBar')
    const button = affixed(page, 'Back to the top')
    const bar = page.locator("[data-block='layer'][data-place='sticky']")
    const readGap = async (): Promise<number> => Math.round((await readBox(bar)).top - (await readBox(button)).bottom)
    await scrollTo(page, WINDOW.height + 20)
    await expect(button).toBeVisible()
    expect((await readBox(button)).right).toBe((await page.evaluate(() => document.documentElement.clientWidth)) - NEAR)
    expect((await readBox(bar)).bottom).toBe(WINDOW.height)
    expect(await readGap()).toBe(NEAR)
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await expect.poll(async () => (await readBox(bar)).bottom).toBeLessThan(WINDOW.height)
    await expect.poll(readGap).toBe(NEAR)
  })
}

test('affix brings the button to the top after one screen, and the button takes the reader and the focus there', async ({ page }) => {
  await open(page, 'affix/ToTheTop')
  const button = affixed(page, 'Back to the top')
  await expect(button).toHaveCount(0)
  await scrollTo(page, WINDOW.height / 2)
  await page.keyboard.press('Shift')
  await expect(button).toHaveCount(0)
  await scrollTo(page, WINDOW.height + 100)
  await expect(button).toBeVisible()
  await button.focus()
  await page.keyboard.press('Enter')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await expect(button).toHaveCount(0)
  await page.keyboard.press('Tab')
  await expect(named(page, 'All chapters')).toBeFocused()
})

test('affix that is away cannot be reached, and it comes when the app says so', async ({ page }) => {
  await open(page, 'affix/Led')
  const note = affixed(page, 'Two new chapters')
  await expect(note).toHaveCount(0)
  await named(page, 'Bring the note').focus()
  await page.keyboard.press('Tab')
  await expect(page.locator('[inert] :focus')).toHaveCount(0)
  await named(page, 'Bring the note').click()
  await expect(note).toBeVisible()
  await note.click()
  await expect(note).toHaveCount(0)
})
