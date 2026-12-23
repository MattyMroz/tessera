import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const WIDE = { width: 720, height: 600 }
const NARROW = { width: 180, height: 600 }

function toolIn(page: Page, bar: string, name: string): Locator {
  return page.getByRole('toolbar', { name: bar, exact: true }).locator(`button[aria-label="${name}"]`)
}

test('toolbar is one stop of Tab, and the arrows go over every tool and around the ends', async ({ page }) => {
  await open(page, 'toolbar/Preview')
  await page.locator('body').press('Tab')
  await expect(toolIn(page, 'Canvas', 'Select')).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(toolIn(page, 'Canvas', 'Redo')).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(toolIn(page, 'Canvas', 'Comment')).toBeFocused()
  await page.keyboard.press('End')
  await expect(toolIn(page, 'Canvas', 'Redo')).toBeFocused()
  await page.keyboard.press('Home')
  await expect(toolIn(page, 'Canvas', 'Select')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('toolbar').locator(':focus')).toHaveCount(0)
})

test('toolbar chooses one tool with a click or a key, and an arrow only moves', async ({ page }) => {
  await open(page, 'toolbar/Preview')
  await expect(toolIn(page, 'Canvas', 'Comment')).toHaveAttribute('aria-checked', 'true')
  await toolIn(page, 'Canvas', 'Measure').click()
  await expect(page.getByText('Tool: ruler, grid: off')).toBeVisible()
  await expect(toolIn(page, 'Canvas', 'Comment')).toHaveAttribute('aria-checked', 'false')
  await page.keyboard.press('ArrowLeft')
  await expect(toolIn(page, 'Canvas', 'Measure')).toHaveAttribute('aria-checked', 'true')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Tool: text, grid: off')).toBeVisible()
})

test('toolbar turns a tool on and off, runs an action, and reaches the tool that is off without using it', async ({ page }) => {
  await open(page, 'toolbar/Preview')
  await toolIn(page, 'Canvas', 'Show the grid').click()
  await expect(toolIn(page, 'Canvas', 'Show the grid')).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Space')
  await expect(page.getByText('grid: off, steps back: 0')).toBeVisible()
  await page.keyboard.press('End')
  await expect(toolIn(page, 'Canvas', 'Redo')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByText('steps back: 0')).toBeVisible()
  await toolIn(page, 'Canvas', 'Undo').click()
  await toolIn(page, 'Canvas', 'Undo').click()
  await toolIn(page, 'Canvas', 'Redo').click()
  await expect(page.getByText('steps back: 1')).toBeVisible()
})

test('toolbar puts what does not fit into its menu, where an action works and gives the focus back', async ({ page }) => {
  await open(page, 'toolbar/Formatting')
  const more = toolIn(page, 'Text', 'More about the text')
  await expect(toolIn(page, 'Text', 'Image')).toBeHidden()
  await page.locator('body').press('Tab')
  await page.keyboard.press('End')
  await expect(more).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(toolIn(page, 'Text', 'List')).toBeFocused()
  await more.click()
  await page.getByRole('menuitem', { name: 'Image' }).click()
  await expect(page.getByText('Added last: an image')).toBeVisible()
  await expect(more).toBeFocused()
})

test('toolbar shows in its menu which tool is chosen and which is on', async ({ page }) => {
  await page.setViewportSize(NARROW)
  await open(page, 'toolbar/Preview')
  const more = toolIn(page, 'Canvas', 'More tools')
  const [measure, grid] = [page.getByRole('menuitemradio', { name: /^Measure/ }), page.getByRole('menuitemcheckbox', { name: /^Show the grid/ })]
  await more.click()
  await expect(measure).toHaveAttribute('aria-checked', 'false')
  await measure.click()
  await expect(page.getByText('Tool: ruler, grid: off')).toBeVisible()
  await expect(measure).toHaveAttribute('aria-checked', 'true')
  await grid.click()
  await expect(page.getByText('Tool: ruler, grid: on')).toBeVisible()
  await expect(grid).toHaveAttribute('aria-checked', 'true')
  await page.keyboard.press('Escape')
  await expect(more).toBeFocused()
})

test('toolbar keeps the focus and the stop of Tab when the place gets narrower and wider', async ({ page }) => {
  await page.setViewportSize(WIDE)
  await open(page, 'toolbar/Preview')
  const more = toolIn(page, 'Canvas', 'More tools')
  await expect(more).toBeHidden()
  await toolIn(page, 'Canvas', 'Undo').focus()
  await page.setViewportSize(NARROW)
  await expect(more).toBeFocused()
  await page.setViewportSize(WIDE)
  await expect(page.getByRole('toolbar').locator(':focus')).toHaveCount(1)
  await toolIn(page, 'Canvas', 'Undo').focus()
  await page.keyboard.press('Tab')
  await page.setViewportSize(NARROW)
  await expect(more).toBeVisible()
  await page.locator('body').press('Tab')
  await expect(page.getByRole('toolbar').locator(':focus')).toBeVisible()
})
