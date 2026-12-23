import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function dayIn(page: Page, calendar: string, name: string): Locator {
  return page.getByRole('group', { name: calendar, exact: true }).getByRole('gridcell', { name, exact: true })
}

function dateIn(page: Page, calendar: string, date: string): Locator {
  return page.getByRole('group', { name: calendar, exact: true }).locator(`[value="${date}"]`)
}

function turnIn(page: Page, calendar: string, name: string): Locator {
  return page.getByRole('group', { name: calendar, exact: true }).getByRole('button', { name, exact: true })
}

function chosenIn(page: Page, calendar: string): Locator {
  return page.getByRole('group', { name: calendar, exact: true }).getByRole('gridcell', { selected: true })
}

const RELEASE = 'Release of chapter 12'
const AWAY = 'Days away'
const CALL = 'Day of the call'

test('calendar chooses a day with a click and leaves the sheet where it is, also for a day of the next month', async ({ page }) => {
  await open(page, 'calendar/Preview')
  await dayIn(page, RELEASE, 'Wednesday, December 9, 2026').click()
  await expect(page.getByText('Chapter 12 goes out on 2026-12-09')).toBeVisible()
  await expect(chosenIn(page, RELEASE)).toHaveAccessibleName('Wednesday, December 9, 2026')
  await dayIn(page, RELEASE, 'Saturday, January 2, 2027').click()
  await expect(page.getByText('Chapter 12 goes out on 2027-01-02')).toBeVisible()
  await expect(page.getByRole('grid', { name: 'December 2026' })).toBeVisible()
})

test('calendar is one stop of Tab, and its keys go by days, weeks, months and years', async ({ page }) => {
  await open(page, 'calendar/Preview')
  await page.locator('body').press('Tab')
  for (const name of ['November 2026', 'December 2026', 'January 2027']) {
    await expect(turnIn(page, RELEASE, name)).toBeFocused()
    await page.keyboard.press('Tab')
  }
  await expect(dayIn(page, RELEASE, 'Tuesday, December 15, 2026')).toBeFocused()
  for (const [key, name] of [
    ['ArrowRight', 'Wednesday, December 16, 2026'],
    ['ArrowDown', 'Wednesday, December 23, 2026'],
    ['Home', 'Sunday, December 20, 2026'],
    ['End', 'Saturday, December 26, 2026'],
    ['ArrowDown', 'Saturday, January 2, 2027'],
    ['PageDown', 'Tuesday, February 2, 2027'],
    ['Shift+PageUp', 'Monday, February 2, 2026'],
    ['ArrowUp', 'Monday, January 26, 2026'],
  ] as const) {
    await page.keyboard.press(key)
    await expect(dayIn(page, RELEASE, name)).toBeFocused()
  }
  await expect(page.getByRole('grid')).toHaveAccessibleName('January 2026')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Chapter 12 goes out on 2026-01-26')).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('group', { name: RELEASE }).locator(':focus')).toHaveCount(0)
})

test('calendar mirrors its sideways keys from right to left', async ({ page }) => {
  await open(page, 'calendar/Preview', { dir: 'rtl' })
  await dayIn(page, RELEASE, 'Tuesday, December 15, 2026').press('ArrowLeft')
  await expect(dayIn(page, RELEASE, 'Wednesday, December 16, 2026')).toBeFocused()
})

test('calendar goes to a year and a month by its title, and Escape goes back', async ({ page }) => {
  await open(page, 'calendar/Preview')
  await turnIn(page, RELEASE, 'December 2026').click()
  await expect(chosenIn(page, RELEASE)).toHaveAccessibleName('December 2026')
  await turnIn(page, RELEASE, '2026').click()
  await turnIn(page, RELEASE, '2004 – 2015').click()
  await dayIn(page, RELEASE, '2012').click()
  await expect(dayIn(page, RELEASE, 'December 2012')).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('grid', { name: 'October 2012' })).toBeVisible()
  await expect(dayIn(page, RELEASE, 'Monday, October 1, 2012')).toBeFocused()
  await turnIn(page, RELEASE, 'October 2012').click()
  await dayIn(page, RELEASE, 'October 2012').press('Escape')
  await expect(page.getByRole('grid', { name: 'October 2012' })).toBeVisible()
  await expect(page.getByText('Chapter 12 goes out on 2026-12-15')).toBeVisible()
})

test('calendar turns no farther than the last month with a day to choose, and its arrow keeps the focus', async ({ page }) => {
  await open(page, 'calendar/Limits')
  await expect(turnIn(page, CALL, 'November 2026')).toHaveAttribute('aria-disabled', 'true')
  await turnIn(page, CALL, 'November 2026').click({ force: true })
  await expect(page.getByRole('grid', { name: 'December 2026' })).toBeVisible()
  await turnIn(page, CALL, 'January 2027').focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('grid', { name: 'February 2027' })).toBeVisible()
  await expect(turnIn(page, CALL, 'March 2027')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('grid', { name: 'February 2027' })).toBeVisible()
})

test('calendar reaches a day that is off without choosing it, and goes no farther than the first day', async ({ page }) => {
  await open(page, 'calendar/Limits')
  await dayIn(page, CALL, 'Tuesday, December 29, 2026').press('ArrowLeft')
  await page.keyboard.press('ArrowLeft')
  await expect(dayIn(page, CALL, 'Sunday, December 27, 2026')).toBeFocused()
  await expect(dayIn(page, CALL, 'Sunday, December 27, 2026')).toHaveAttribute('aria-disabled', 'true')
  await page.keyboard.press('Enter')
  await dayIn(page, CALL, 'Friday, December 25, 2026').click({ force: true })
  await expect(chosenIn(page, CALL)).toHaveAccessibleName('Tuesday, December 29, 2026')
  await page.keyboard.press('PageUp')
  await expect(dayIn(page, CALL, 'Wednesday, December 23, 2026')).toBeFocused()
})

test('calendar takes a range with two clicks in any order and shows it before the second one', async ({ page }) => {
  await open(page, 'calendar/Days')
  const preview = page.locator('[data-hovering]')
  await dateIn(page, AWAY, '2026-12-16').click()
  await expect(chosenIn(page, AWAY)).toHaveCount(1)
  await expect(page.getByText('From 2026-12-09 to 2026-12-22')).toBeVisible()
  await dateIn(page, AWAY, '2026-12-18').hover()
  await expect(preview).toHaveCount(3)
  await dateIn(page, AWAY, '2026-12-10').hover()
  await expect(preview).toHaveCount(7)
  await dateIn(page, AWAY, '2026-12-10').click()
  await expect(page.getByText('From 2026-12-10 to 2026-12-16')).toBeVisible()
  await expect(chosenIn(page, AWAY)).toHaveCount(7)
  await expect(preview).toHaveCount(0)
})

test('calendar takes a range over two months by keys, and Escape forgets a start', async ({ page }) => {
  await open(page, 'calendar/Days')
  await dateIn(page, AWAY, '2026-12-09').press('Enter')
  await page.keyboard.press('ArrowDown')
  await expect(page.locator('[data-hovering]')).toHaveCount(8)
  await page.keyboard.press('Escape')
  await expect(page.locator('[data-hovering]')).toHaveCount(0)
  await expect(chosenIn(page, AWAY)).toHaveCount(14)
  await page.keyboard.press('Enter')
  await page.keyboard.press('PageDown')
  await page.keyboard.press('Enter')
  await expect(page.getByText('From 2026-12-16 to 2027-01-16')).toBeVisible()
})

test('calendar turns to a value of the app that is not on its sheet, and shows none for null', async ({ page }) => {
  await open(page, 'calendar/Days')
  await page.getByRole('button', { name: 'Summer break' }).click()
  await expect(page.getByRole('grid', { name: 'July 2027' })).toBeVisible()
  await expect(chosenIn(page, AWAY)).toHaveCount(14)
  await page.getByRole('button', { name: 'Clear' }).click()
  await expect(chosenIn(page, AWAY)).toHaveCount(0)
  await expect(page.getByText('Nobody is away')).toBeVisible()
})

test('calendar sends its days with a form and takes the first ones back on reset', async ({ page }) => {
  await open(page, 'calendar/InForm')
  await dayIn(page, 'Deadline', 'Thursday, December 31, 2026').click()
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText('deadline=2026-12-31')).toBeVisible()
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(chosenIn(page, 'Deadline')).toHaveAccessibleName('Tuesday, December 29, 2026')
})

test('calendar out of use takes no focus and no click', async ({ page }) => {
  await open(page, 'calendar/Extremes')
  const calendar = page.getByRole('group', { name: 'Out of use' })
  await expect(calendar.locator('button:not(:disabled)')).toHaveCount(0)
})
