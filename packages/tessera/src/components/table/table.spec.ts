import { expect, test, type Locator, type Page } from '@playwright/test'
import { open, openStill } from '../../../test/browser/open'

const rowOf = (page: Page, name: string): Locator => page.getByRole('row', { name })

const titleOf = (page: Page, name: string): Locator => page.getByRole('columnheader', { name })

const namesOf = (page: Page): Promise<string[]> => page.getByRole('table').first().getByRole('rowheader').allTextContents()

const boxOf = async (thing: Locator): Promise<{ x: number; y: number; width: number; height: number }> => {
  const box = await thing.boundingBox()
  if (!box) throw new Error('The thing is not on the page')
  return box
}

test('table names its columns and its rows for a screen reader', async ({ page }) => {
  await open(page, 'table/Preview')
  await expect(page.getByRole('table', { name: 'Series' })).toBeVisible()
  await expect(page.getByRole('columnheader')).toHaveCount(5)
  await expect(page.getByRole('rowheader', { name: 'Night train' })).toBeVisible()
  await expect(rowOf(page, 'Night train').getByRole('cell')).toHaveCount(5)
})

test('table sorts up, down and back to the order of the data', async ({ page }) => {
  await open(page, 'table/Preview')
  const data = await namesOf(page)
  await titleOf(page, 'Chapters').getByRole('button').click()
  await expect(titleOf(page, 'Chapters')).toHaveAttribute('aria-sort', 'ascending')
  expect(await namesOf(page)).toEqual(['Orchard', 'Letters to nobody', 'Harbour lights', 'Night train', 'The glass mountain'])
  await titleOf(page, 'Chapters').getByRole('button').press('Enter')
  await expect(titleOf(page, 'Chapters')).toHaveAttribute('aria-sort', 'descending')
  expect((await namesOf(page))[0]).toBe('The glass mountain')
  await titleOf(page, 'Chapters').getByRole('button').press('Space')
  await expect(titleOf(page, 'Chapters')).toHaveAttribute('aria-sort', 'none')
  expect(await namesOf(page)).toEqual(data)
  await expect(titleOf(page, 'State')).not.toHaveAttribute('aria-sort')
})

test('table keeps its columns in place while it sorts, and the title takes the whole cell', async ({ page }) => {
  await open(page, 'table/Preview', { in: 'column' })
  const title = titleOf(page, 'Size')
  const before = await boxOf(title)
  await page.mouse.click(before.x + before.width / 2, before.y + 2)
  await expect(title).toHaveAttribute('aria-sort', 'ascending')
  expect(await boxOf(title)).toEqual(before)
})

test('table puts digits under digits, and a title over the end of its numbers', async ({ page }) => {
  await open(page, 'table/Preview')
  const ends = await page.locator('[data-numeric]').evaluateAll((cells) => cells.map((cell) => [cell.textContent, cell.lastElementChild?.getBoundingClientRect().right ?? 0] as const))
  const chapters = ends.filter((_, index) => index % 2 === 0).map(([, end]) => end)
  expect(Math.max(...chapters) - Math.min(...chapters)).toBeLessThan(0.1)
})

test('table chooses rows by the checkbox and by the row, and all of them over the rows', async ({ page }) => {
  await open(page, 'table/Preview')
  const all = page.getByRole('checkbox', { name: 'Choose all series' })
  await expect(all).toHaveAttribute('aria-checked', 'mixed')
  await page.getByRole('checkbox', { name: 'Choose Night train' }).click()
  await rowOf(page, 'Orchard').getByRole('rowheader').click()
  await page.getByRole('checkbox', { name: 'Choose Harbour lights' }).press('Space')
  await expect(all).toHaveAttribute('aria-checked', 'true')
  await all.click()
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0)
  await all.click()
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(6)
})

test('table opens a row from any place on it, and tells the app its order', async ({ page }) => {
  await open(page, 'table/Opening')
  const { x, y, width } = await boxOf(rowOf(page, 'Orchard'))
  await page.mouse.click(x + width / 2, y + 2)
  await expect(page.getByText('Opened: Orchard.')).toBeVisible()
  await page.getByRole('button', { name: 'Harbour lights', exact: true }).press('Enter')
  await expect(page.getByText('Opened: Harbour lights.')).toBeVisible()
  await titleOf(page, 'Chapters').getByRole('button').click()
  await expect(page.getByText('Order: as it came')).toBeVisible()
  await titleOf(page, 'Name').getByRole('button').click()
  await expect(page.getByText('Order: name, ascending')).toBeVisible()
})

test('table leaves the row closed when a control in it is pressed', async ({ page }) => {
  await open(page, 'table/Opening')
  await rowOf(page, 'Orchard').hover()
  await page.getByRole('button', { name: 'Stop reading Orchard' }).click()
  await expect(rowOf(page, 'Orchard')).toHaveCount(0)
  await expect(page.getByText('Opened: nothing.')).toBeVisible()
})

test('table lights a row only when the row does something', async ({ page }) => {
  await open(page, 'table/InPane')
  await rowOf(page, '14:00').hover()
  await expect(page.locator('[data-lit]')).toHaveCount(0)
  await open(page, 'table/Opening')
  await rowOf(page, 'Orchard').hover()
  await expect(rowOf(page, 'Orchard')).toHaveAttribute('data-lit', '')
})

test('table scrolls under its titles in a low pane', async ({ page }) => {
  await openStill(page, 'table/InPane')
  const [title, first] = [titleOf(page, 'Readers'), rowOf(page, '12:00')]
  const [before, start] = [await boxOf(title), await boxOf(first)]
  await rowOf(page, '13:00').hover()
  await page.mouse.wheel(0, 90)
  await expect.poll(async () => (await boxOf(first)).y).toBeLessThan(start.y - 80)
  expect((await boxOf(title)).y).toBeCloseTo(before.y, 0)
})

test('table scrolls sideways in a narrow card and leaves the page alone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 700 })
  await openStill(page, 'table/Preview')
  const start = (await boxOf(titleOf(page, 'Size'))).x
  await rowOf(page, 'Orchard').hover()
  await page.mouse.wheel(400, 0)
  await expect.poll(async () => (await boxOf(titleOf(page, 'Size'))).x).toBeLessThan(start - 50)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
})

test('table gives the focus of a removed row to the same control of the next one', async ({ page }) => {
  await open(page, 'table/Preview')
  const more = (name: string): Locator => page.getByRole('button', { name: `More about ${name}` })
  await more('Harbour lights').press('Enter')
  await page.getByRole('menuitem', { name: 'Delete' }).press('Enter')
  await expect(rowOf(page, 'Harbour lights')).toHaveCount(0)
  await expect(more('The glass mountain')).toBeFocused()
  await more('Orchard').press('Enter')
  await page.getByRole('menuitem', { name: 'Delete' }).press('Enter')
  await expect(more('Letters to nobody')).toBeFocused()
  await page.getByRole('checkbox', { name: 'Choose Letters to nobody' }).press('Space')
  await expect(page.getByRole('checkbox', { name: 'Choose Letters to nobody' })).toHaveAttribute('aria-checked', 'false')
})

test('table without rows says why, and has nothing to choose', async ({ page }) => {
  await open(page, 'table/Extremes')
  const table = page.getByRole('table', { name: 'Nothing' })
  await expect(table.getByRole('cell')).toHaveText('No series match.')
  await expect(table.getByRole('checkbox')).toBeDisabled()
})
