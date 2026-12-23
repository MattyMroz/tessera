import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const SEAM = 2
const OFFLINE = 'Can I read without the internet?'
const PEOPLE = 'Who sees what I read?'
const MONEY = 'What happens when I stop paying?'

const titleOf = (page: Page, name: string): Locator => page.getByRole('button', { name })

const panelOf = (page: Page, name: string): Locator => page.getByRole('region', { name })

test('accordion shows headings with buttons that tell what they open', async ({ page }) => {
  await open(page, 'accordion/Preview')
  await expect(page.getByRole('heading', { name: OFFLINE, level: 3 })).toBeVisible()
  await expect(titleOf(page, OFFLINE)).toHaveAttribute('aria-expanded', 'true')
  await expect(titleOf(page, PEOPLE)).toHaveAttribute('aria-expanded', 'false')
  await expect(panelOf(page, OFFLINE)).toContainText('Read offline')
  expect(await titleOf(page, OFFLINE).getAttribute('aria-controls')).toBe(await panelOf(page, OFFLINE).getAttribute('id'))
})

test('accordion keeps one section open, and none after a second click', async ({ page }) => {
  await open(page, 'accordion/Preview')
  await titleOf(page, PEOPLE).click()
  await expect(panelOf(page, PEOPLE)).toBeVisible()
  await expect(page.getByText('Read offline')).toBeHidden()
  await titleOf(page, PEOPLE).click()
  await expect(page.getByText('Nobody, until')).toBeHidden()
})

test('accordion with several sections closes only the clicked one', async ({ page }) => {
  await open(page, 'accordion/Several')
  await titleOf(page, 'Storage').click()
  await titleOf(page, 'Reading').click()
  await expect(page.getByRole('radio', { name: 'One page' })).toBeHidden()
  await expect(page.getByRole('checkbox', { name: 'Replies' })).toBeVisible()
  await expect(page.getByText('240 titles')).toBeVisible()
})

test('accordion goes by keys from title to title and opens them', async ({ page }) => {
  await open(page, 'accordion/Several')
  await page.keyboard.press('Tab')
  await expect(titleOf(page, 'Reading')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(titleOf(page, 'Reading')).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Tab')
  await expect(titleOf(page, 'News')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('checkbox', { name: 'New chapters' })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Space')
  await expect(titleOf(page, 'Reading')).toHaveAttribute('aria-expanded', 'true')
})

test('accordion follows the app and tells it what the reader opened', async ({ page }) => {
  await open(page, 'accordion/StepByStep')
  await page.getByRole('button', { name: 'Next step' }).click()
  await expect(titleOf(page, 'Read all letters')).toHaveAttribute('aria-expanded', 'true')
  await titleOf(page, 'Choose the readers').click()
  await expect(titleOf(page, 'Read all letters')).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByRole('button', { name: 'Next step' })).toBeDisabled()
})

test('accordion leaves no room for a closed section, and opens it when the browser finds a word in it', async ({ page }) => {
  await open(page, 'accordion/Preview')
  const [people, money] = [await titleOf(page, PEOPLE).boundingBox(), await titleOf(page, MONEY).boundingBox()]
  expect((money?.y ?? 0) - (people?.y ?? 0) - (people?.height ?? 0)).toBeCloseTo(SEAM, 1)
  const find = (words: Locator): Promise<boolean> => words.evaluate((element) => element.dispatchEvent(new Event('beforematch', { bubbles: true })))
  await find(page.getByText('Read offline'))
  await expect(titleOf(page, OFFLINE)).toHaveAttribute('aria-expanded', 'true')
  await find(page.locator('[aria-labelledby]', { hasText: 'Your library stays' }))
  await expect(titleOf(page, MONEY)).toHaveAttribute('aria-expanded', 'true')
})

test('accordion keeps the focus on the title when the section that had it closes', async ({ page }) => {
  await open(page, 'accordion/Several')
  await page.getByRole('checkbox', { name: 'Replies' }).focus()
  await titleOf(page, 'News').evaluate((title) => title instanceof HTMLElement && title.click())
  await expect(titleOf(page, 'News')).toBeFocused()
})

test('accordion takes the whole height of a section in the first frame', async ({ page }) => {
  await open(page, 'accordion/Preview')
  const heights = await titleOf(page, PEOPLE).evaluate(async (title) => {
    const list = title.closest("[data-part='rows']")
    const read = (): Promise<number> => new Promise((done) => requestAnimationFrame(() => done(list?.getBoundingClientRect().height ?? 0)))
    if (title instanceof HTMLElement) title.click()
    await read()
    return [await read(), await read(), await read(), await read(), await read()]
  })
  expect(new Set(heights.slice(1)).size).toBe(1)
})

test('accordion does not open a section that is out of use', async ({ page }) => {
  await open(page, 'accordion/Extremes')
  const off = titleOf(page, 'Out of use')
  await expect(off).toBeDisabled()
  await off.click({ force: true })
  await page.locator('[aria-labelledby]', { hasText: 'Nobody sees this' }).evaluate((panel) => panel.dispatchEvent(new Event('beforematch', { bubbles: true })))
  await expect(off).toHaveAttribute('aria-expanded', 'false')
})
