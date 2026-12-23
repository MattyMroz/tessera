import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function tileIn(page: Page, group: string, name: string): Locator {
  return page.getByRole('radiogroup', { name: group }).getByRole('radio', { name, exact: true })
}

test('toggle-group chooses with a click and tells the app the new value', async ({ page }) => {
  await open(page, 'toggle-group/Preview')
  await tileIn(page, 'Updates', 'Never').click()
  await expect(tileIn(page, 'Updates', 'Never')).toBeChecked()
  await expect(tileIn(page, 'Updates', 'Every two weeks')).not.toBeChecked()
  await expect(page.getByText('Updates come: never')).toBeVisible()
})

test('toggle-group is one stop of Tab, and the arrows choose and come back to the start', async ({ page }) => {
  await open(page, 'toggle-group/BesideButtons')
  await page.getByRole('button', { name: 'Cancel' }).focus()
  await page.keyboard.press('Tab')
  await expect(tileIn(page, 'Range', 'Week')).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(tileIn(page, 'Range', 'Day')).toBeFocused()
  await expect(tileIn(page, 'Range', 'Day')).toBeChecked()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Save changes' })).toBeFocused()
})

test('toggle-group takes no choice of a tile or a group that is off', async ({ page }) => {
  await open(page, 'toggle-group/Extremes')
  await tileIn(page, 'One of them is off', 'Week').click({ force: true })
  await tileIn(page, 'All of it is off', 'Day').click({ force: true })
  await expect(tileIn(page, 'One of them is off', 'Day')).toBeChecked()
  await expect(tileIn(page, 'All of it is off', 'Week')).toBeChecked()
})

test('toggle-group without a choice starts at its first tile and chooses it with Space', async ({ page }) => {
  await open(page, 'toggle-group/Extremes')
  const first = tileIn(page, 'Nothing chosen yet', 'Day')
  await expect(first).not.toBeChecked()
  await page.locator('body').press('Tab')
  await expect(first).toBeFocused()
  await page.keyboard.press('Space')
  await expect(first).toBeChecked()
})

test('toggle-group and radio group led by the app can have nothing chosen, at the start and again', async ({ page }) => {
  const said: string[] = []
  page.on('console', (message) => message.type() === 'error' && said.push(message.text()))
  await open(page, 'forms/Cleared')
  await expect(page.getByRole('radio', { checked: true })).toHaveAccessibleName('Solo')
  await tileIn(page, 'Rhythm', 'Week').click()
  await expect(tileIn(page, 'Rhythm', 'Week')).toBeChecked()
  await page.getByRole('button', { name: 'Clear' }).click()
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
  await tileIn(page, 'Rhythm', 'Week').click()
  await expect(tileIn(page, 'Rhythm', 'Week')).toBeChecked()
  expect(said).toEqual([])
})

test('toggle-group in a narrow place brings the chosen tile into view', async ({ page }) => {
  await page.setViewportSize({ width: 150, height: 600 })
  await open(page, 'toggle-group/InRow')
  const track = page.getByRole('radiogroup', { name: 'Range' })
  const isInside = async (tile: Locator): Promise<boolean> => {
    const [outer, inner] = [await track.boundingBox(), await tile.boundingBox()]
    return outer !== null && inner !== null && inner.x >= outer.x && inner.x + inner.width <= outer.x + outer.width
  }
  await expect.poll(() => isInside(tileIn(page, 'Range', 'Week'))).toBe(true)
  await tileIn(page, 'Range', 'Week').press('ArrowLeft')
  await expect.poll(() => isInside(tileIn(page, 'Range', 'Day'))).toBe(true)
})
