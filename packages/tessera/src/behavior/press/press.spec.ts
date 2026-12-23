import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

for (const [name, hold, release] of [
  ['pointer', 'pointerdown', 'pointerup'],
  ['key', 'keydown', 'keyup'],
] as const) {
  test(`a thing that goes away while a ${name} holds it leaves no error behind`, async ({ page }) => {
    const problems: string[] = []
    page.on('pageerror', (error) => problems.push(String(error)))
    await open(page, 'popups/Leaving')
    const remove = page.getByRole('button', { name: 'Remove' })
    await remove.focus()
    await remove.dispatchEvent(hold, { bubbles: true, button: 0, key: ' ', pointerId: 7 })
    await expect(remove).toHaveAttribute('data-pressing')
    await page.evaluate(() => dispatchEvent(new Event('leave')))
    await expect(remove).toHaveCount(0)
    await page.locator('body').dispatchEvent(release, { bubbles: true, button: 0, key: ' ', pointerId: 7 })
    await page.waitForTimeout(100)
    expect(problems).toEqual([])
  })
}
