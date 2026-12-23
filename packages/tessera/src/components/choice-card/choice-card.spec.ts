import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const INSIDE = { x: 8, y: 24 }

function one(page: Page, name: string): Locator {
  return page.getByRole('radio', { name })
}

function many(page: Page, name: string): Locator {
  return page.getByRole('checkbox', { name })
}

test('choice card is chosen by a click anywhere on it, one at a time', async ({ page }) => {
  await open(page, 'choice-card/Preview')
  await expect(one(page, 'Reader')).toBeChecked()
  await one(page, 'Team').click({ position: INSIDE })
  await expect(one(page, 'Team')).toBeChecked()
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(1)
  await one(page, 'Team').click({ position: INSIDE })
  await expect(one(page, 'Team')).toBeChecked()
})

test('choice card of a group with one choice is chosen by the arrows, round at the end', async ({ page }) => {
  await open(page, 'choice-card/Preview')
  await page.keyboard.press('Tab')
  await expect(one(page, 'Reader')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(one(page, 'Team')).toBeChecked()
  await page.keyboard.press('ArrowDown')
  await expect(one(page, 'Free')).toBeChecked()
  await expect(one(page, 'Free')).toBeFocused()
})

test('choice card of a group with many is turned on and off by itself', async ({ page }) => {
  await open(page, 'choice-card/Many')
  await many(page, 'Glossary').click({ position: INSIDE })
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(3)
  await page.keyboard.press('Space')
  await expect(many(page, 'Glossary')).not.toBeChecked()
  await page.keyboard.press('Tab')
  await expect(many(page, 'Fonts')).toBeFocused()
  await page.keyboard.press('Space')
  await expect(many(page, 'Fonts')).toBeChecked()
  await expect(many(page, 'Pages')).toBeChecked()
})

test('choice card is named by its title and described by its sentence', async ({ page }) => {
  await open(page, 'choice-card/Preview')
  await expect(page.getByRole('radiogroup', { name: 'Plan' })).toBeVisible()
  await expect(page.getByRole('radio', { name: 'Reader', exact: true })).toHaveAccessibleDescription('Every library, sync on three devices.')
  await open(page, 'choice-card/Prices')
  await expect(page.getByRole('radio', { name: 'Once a year', exact: true })).toHaveAccessibleDescription('Two months cost nothing. €60 a year')
})

test('choice card without a group is a checkbox that a form can send', async ({ page }) => {
  await open(page, 'choice-card/Alone')
  const copy = many(page, 'Keep a copy on this computer')
  await expect(copy).not.toBeChecked()
  await copy.click()
  await expect(copy).toBeChecked()
  await expect(page.locator("input[name='copy']")).toHaveValue('yes')
})

test('choice card that is off ignores a click and the arrows pass over it', async ({ page }) => {
  await open(page, 'choice-card/Extremes')
  await one(page, 'Off').click({ position: INSIDE, force: true })
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
  await one(page, 'Short').click({ position: INSIDE })
  await page.keyboard.press('ArrowDown')
  await expect(one(page, 'With an icon alone')).toBeChecked()
  await many(page, 'Chosen and off').click({ position: INSIDE, force: true })
  await expect(many(page, 'Chosen and off')).toBeChecked()
})

test('choice card keeps its place and its size when it is chosen', async ({ page }) => {
  await open(page, 'choice-card/Many')
  const read = (): Promise<unknown> => page.getByRole('checkbox').evaluateAll((cards) => cards.map((card) => JSON.stringify(card.getBoundingClientRect())))
  const before = await read()
  await many(page, 'Fonts').click({ position: INSIDE })
  await expect(many(page, 'Fonts')).toBeChecked()
  expect(await read()).toEqual(before)
})
