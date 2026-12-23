import { expect, test, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const STAY = 1400

async function openWithClipboard(page: Page, answer: 'takes' | 'refuses'): Promise<void> {
  await page.clock.install({ time: 0 })
  await page.addInitScript((isTaking) => {
    const copied: string[] = []
    Object.assign(window, { copied })
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          if (!isTaking) throw new Error('The clipboard is closed')
          copied.push(text)
        },
      },
    })
  }, answer === 'takes')
  await open(page, 'code/Preview')
  await page.clock.pauseAt(10_000)
}

test('code copies its whole text, says so with a tick and a sentence, and comes back to the button', async ({ page }) => {
  await openWithClipboard(page, 'takes')
  const button = page.getByRole('button', { name: 'Copy' })
  const tick = button.locator("[data-part='shown'] > [data-look='check']")
  const before = await button.boundingBox()
  await button.click()
  await expect(tick).toHaveCount(1)
  await expect(page.locator("[aria-live='polite'] p")).toHaveText('Copied')
  expect(await button.boundingBox()).toEqual(before)
  expect(await page.evaluate((): unknown => Reflect.get(window, 'copied'))).toEqual([await page.locator('pre').textContent()])
  await page.clock.runFor(STAY - 100)
  await expect(tick).toHaveCount(1)
  await page.clock.runFor(200)
  await expect(tick).toHaveCount(0)
})

test('code shows no tick when the browser refuses, and the app hears about it', async ({ page }) => {
  await openWithClipboard(page, 'refuses')
  const refusal = page.waitForEvent('pageerror')
  await page.getByRole('button', { name: 'Copy' }).click()
  expect(String(await refusal)).toContain('The clipboard is closed')
  await expect(page.locator("[data-look='check']")).toHaveCount(0)
  await expect(page.locator("[aria-live='polite'] p")).toHaveCount(0)
})

for (const dir of ['ltr', 'rtl'] as const) {
  test(`code starts on the left and scrolls long lines inside its plate, ${dir}`, async ({ page }) => {
    await page.setViewportSize({ width: 420, height: 500 })
    await open(page, 'code/LongLine', { dir })
    const code = page.locator('pre')
    const plate = await page.getByRole('figure', { name: 'Terminal' }).boundingBox()
    const start = (await code.boundingBox())?.x ?? 0
    expect(start).toBeGreaterThan(plate?.x ?? 0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(420)
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('ArrowRight')
    await expect.poll(async () => (await code.boundingBox())?.x ?? 0).toBeLessThan(start)
  })
}

test('code without a title shows the name of its language, and code without anything is only a text', async ({ page }) => {
  await open(page, 'code/WithoutTitle')
  await expect(page.getByRole('figure', { name: 'shell' }).getByText('shell', { exact: true })).toBeVisible()
  const log = page.getByRole('figure').last()
  await expect(log.getByRole('button')).toHaveCount(0)
  await expect(log).toHaveText(/^10:42:01 {2}Opened chapter 12\n/)
})
