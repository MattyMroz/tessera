import { expect, test, type Page } from '@playwright/test'
import { openScene } from '../../test/browser/behavior/open-scene'

async function openSaver(page: Page): Promise<void> {
  await page.clock.install({ time: 0 })
  await openScene(page, 'value')
  await page.clock.pauseAt(1000)
}

test('a short work shows no sign', async ({ page }) => {
  await openSaver(page)
  await page.locator('#save').click()
  await page.clock.runFor(239)
  await page.locator('#finish').click()
  await page.clock.runFor(2000)
  await expect(page.locator('#save')).toHaveText('Save')
})

test('a longer work shows its sign after the wait and keeps it for the stay, however often the button renders', async ({ page }) => {
  await openSaver(page)
  const save = page.locator('#save')
  await save.click()
  await page.clock.runFor(200)
  await page.locator('#again').click()
  await page.clock.runFor(40)
  await expect(save).toHaveText('spinner')
  await page.clock.runFor(100)
  await page.locator('#finish').click()
  await page.clock.runFor(300)
  await page.locator('#again').click()
  await page.clock.runFor(79)
  await expect(save).toHaveText('spinner')
  await page.clock.runFor(1)
  await expect(save).toHaveText('Save')
})

test('a second click does nothing and leaves the focus where it is until the sign is gone', async ({ page }) => {
  await openSaver(page)
  const save = page.locator('#save')
  await save.click()
  await save.click()
  await save.press('Enter')
  await expect(page.locator('#log li')).toHaveText(['clicked', 'sent'])
  await expect(save).toBeFocused()
  await page.clock.runFor(240)
  await page.locator('#finish').click()
  await save.click()
  await expect(page.locator('#log li')).toHaveText(['clicked', 'sent'])
  await page.clock.runFor(480)
  await save.click()
  await expect(page.locator('#log li')).toHaveText(['clicked', 'sent', 'clicked', 'sent'])
})
