import { expect, test, type Locator, type Page } from '@playwright/test'
import { FINGER, open } from '../../../test/browser/open'
import { readTip } from '../../../test/browser/picture'

const rowOf = (page: Page, name: string): Locator => page.getByRole('treeitem', { name })

const chevronOf = (page: Page, name: string): Locator => rowOf(page, name).locator("[data-slot='toggle'] > *")

const middleOf = async (thing: Locator): Promise<number> => {
  const box = await thing.boundingBox()
  return (box?.x ?? 0) + (box?.width ?? 0) / 2
}

test('tree tells the level, the place and the state of every row', async ({ page }) => {
  await open(page, 'tree/Preview')
  await expect(page.getByRole('tree', { name: 'Files' })).toBeVisible()
  const chapter = rowOf(page, 'Chapter 12')
  await expect(chapter).toHaveAccessibleName('Chapter 12 26')
  await expect(chapter).toHaveAttribute('aria-expanded', 'true')
  await expect(chapter).toHaveAttribute('aria-level', '2')
  await expect(rowOf(page, 'letters.json')).toHaveAttribute('aria-posinset', '4')
  await expect(rowOf(page, 'letters.json')).toHaveAttribute('aria-setsize', '4')
  await expect(rowOf(page, 'letters.json')).not.toHaveAttribute('aria-expanded')
  await expect(page.getByRole('treeitem', { selected: true })).toHaveAccessibleName('page-01.png')
})

test('tree chooses and opens a branch by its row, and only opens it by the chevron', async ({ page }) => {
  await open(page, 'tree/Preview')
  await chevronOf(page, 'Harbour lights').click()
  await expect(rowOf(page, 'Harbour lights')).toHaveAttribute('aria-expanded', 'true')
  await expect(rowOf(page, 'page-01.png')).toHaveAttribute('aria-selected', 'true')
  await rowOf(page, 'Harbour lights').click()
  await expect(rowOf(page, 'Harbour lights')).toHaveAttribute('aria-expanded', 'false')
  await expect(rowOf(page, 'Harbour lights')).toHaveAttribute('aria-selected', 'true')
})

test('tree stands the chevron of a child under the icon of its branch', async ({ page }) => {
  await open(page, 'tree/Preview')
  const icon = rowOf(page, 'Night train').locator("[data-slot='icon']")
  expect(await middleOf(chevronOf(page, 'Chapter 12'))).toBeCloseTo(await middleOf(icon), 0)
})

test('tree goes by the arrows through open branches', async ({ page }) => {
  await open(page, 'tree/Preview')
  await page.keyboard.press('Tab')
  await expect(rowOf(page, 'page-01.png')).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(rowOf(page, 'Chapter 12')).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(rowOf(page, 'cover.png')).toHaveCount(0)
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(rowOf(page, 'notes.md')).toBeFocused()
  await page.keyboard.press('Home')
  await expect(rowOf(page, 'Night train')).toBeFocused()
  await page.keyboard.press('End')
  await expect(rowOf(page, 'glossary.md')).toBeFocused()
  await expect(page.getByRole('treeitem', { selected: true })).toHaveCount(0)
})

test('tree turns the arrows round from right to left', async ({ page }) => {
  await open(page, 'tree/Preview', { dir: 'rtl' })
  expect(await readTip(page, chevronOf(page, 'Harbour lights').locator('svg'))).toBe('left')
  await rowOf(page, 'Harbour lights').focus()
  await page.keyboard.press('ArrowLeft')
  await expect(rowOf(page, 'Harbour lights')).toHaveAttribute('aria-expanded', 'true')
})

test('tree finds a row by the letters of its name, and chooses it by Enter and Space', async ({ page }) => {
  await open(page, 'tree/Preview')
  await page.keyboard.press('Tab')
  await page.keyboard.type('peo')
  await expect(rowOf(page, 'people.md')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(rowOf(page, 'people.md')).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter')
  await expect(rowOf(page, 'Chapter 11')).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Space')
  await expect(rowOf(page, 'Chapter 11')).toHaveAttribute('aria-expanded', 'true')
  await expect(rowOf(page, 'Chapter 11')).toHaveAttribute('aria-selected', 'true')
})

test('tree is one stop of the Tab key, with the controls of the focused row behind it', async ({ page }) => {
  await open(page, 'tree/Actions')
  await page.keyboard.press('Tab')
  await expect(rowOf(page, 'Night train')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'More about Chapter 12' })).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Escape')
  await page.keyboard.press('Shift+Tab')
  await expect(rowOf(page, 'Chapter 12')).toBeFocused()
  await expect(page.getByRole('treeitem', { selected: true })).toHaveCount(0)
})

test('tree gives the focus of a removed row to the next one', async ({ page }) => {
  await open(page, 'tree/Actions')
  const remove = async (name: string): Promise<void> => {
    await rowOf(page, name).hover()
    await page.getByRole('button', { name: `More about ${name}` }).click()
    await expect(rowOf(page, name)).toHaveAttribute('data-open', '')
    await page.getByRole('menuitem', { name: 'Delete' }).click()
    await expect(rowOf(page, name)).toHaveCount(0)
  }
  await remove('notes.md')
  await expect(rowOf(page, 'people.md')).toBeFocused()
  await remove('glossary.md')
  await expect(rowOf(page, 'Harbour lights')).toBeFocused()
  await remove('Night train')
  await remove('Harbour lights')
  await expect(page.getByText('Everything is deleted.')).toBeVisible()
})

test('tree follows the app and tells it what the reader did', async ({ page }) => {
  await open(page, 'tree/Controlled')
  await page.getByRole('button', { name: 'Open all' }).click()
  await rowOf(page, 'Corners').click()
  await expect(page.getByText('Shown now: corners')).toBeVisible()
  await page.getByRole('button', { name: 'Close all' }).click()
  await expect(page.getByRole('treeitem')).toHaveCount(3)
  await rowOf(page, 'Start').click()
  await expect(rowOf(page, 'Theming')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Close all' })).not.toBeFocused()
})

test('tree does nothing with a row that is out of use', async ({ page }) => {
  await open(page, 'tree/Extremes')
  const off = page.getByRole('treeitem', { name: 'Out of use', exact: true })
  await expect(off).toBeDisabled()
  await off.click({ force: true })
  await chevronOf(page, 'Out of use').first().click({ force: true })
  await expect(off).toHaveAttribute('aria-expanded', 'false')
  await rowOf(page, 'No icon').focus()
  await page.keyboard.press('ArrowDown')
  await expect(rowOf(page, 'Still works')).toBeFocused()
})

test('tree leaves the name of the deepest row as wide as a row is high', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await open(page, 'tree/Extremes')
  const deepest = rowOf(page, 'Level 12')
  const [row, name] = [await deepest.boundingBox(), await deepest.locator("[data-slot='label']").boundingBox()]
  expect(name?.width).toBeCloseTo(row?.height ?? 0, 1)
})

test.describe('under a finger', () => {
  test.use(FINGER)

  test('tree shows the controls of every row beside its words', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'A finger needs the emulation of Chromium')
    await open(page, 'tree/Actions')
    await expect(page.getByRole('button', { name: 'More about Chapter 12' })).toBeVisible()
    await expect(rowOf(page, 'Chapter 12').getByText('26')).toBeVisible()
    await rowOf(page, 'Chapter 12').tap()
    await expect(rowOf(page, 'cover.png')).toBeVisible()
  })
})
