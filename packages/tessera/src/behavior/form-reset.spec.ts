import { expect, test, type Page } from '@playwright/test'
import { open } from '../../test/browser/open'

type State = { readonly seen: readonly string[]; readonly sent: string }

const TITLE = 'Title'

function readForm(page: Page): Promise<State> {
  return page.locator('form').evaluate((form) => {
    if (!(form instanceof HTMLFormElement)) throw new Error('There is no form')
    const controls = form.querySelectorAll("[aria-checked], [role='slider'], [role='combobox'], input:not([type='hidden'], [aria-hidden='true'])")
    const readState = (control: Element): string | null => {
      if (control instanceof HTMLInputElement) return control.value
      if (control.matches("[role='combobox']")) return control.querySelector("[data-part='shown']")?.textContent ?? null
      return control.getAttribute('aria-checked') ?? control.getAttribute('aria-valuenow')
    }
    return {
      seen: [...controls].map((control) => `${control.getAttribute('role') ?? 'text'} ${readState(control)}`),
      sent: [...new FormData(form)].map((entry) => entry.join('=')).join('&'),
    }
  })
}

async function changeEverything(page: Page): Promise<void> {
  await page.getByRole('textbox', { name: TITLE, exact: true }).fill('Morning train')
  await page.getByRole('textbox', { name: 'Subtitle' }).fill('Two')
  await page.keyboard.press('Enter')
  await page.getByRole('combobox', { name: 'Language' }).click()
  await page.getByRole('option', { name: 'Polish' }).click()
  for (const words of ['News', 'Quiet', 'Art', 'Music', 'Team', 'Week']) await page.getByText(words, { exact: true }).click()
  await page.getByRole('slider', { name: 'Volume' }).press('PageUp')
}

test('a reset brings every control back to its first value, on the page and in the form', async ({ page }) => {
  await open(page, 'forms/OwnValues')
  const before = await readForm(page)
  await changeEverything(page)
  const changed = await readForm(page)
  expect(changed.seen.filter((state, place) => state === before.seen[place])).toEqual([])
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect.poll(() => readForm(page)).toEqual(before)
})

test('a reset that the app refuses changes nothing', async ({ page }) => {
  await open(page, 'forms/OwnValues')
  await changeEverything(page)
  const changed = await readForm(page)
  await page.getByRole('button', { name: 'Refuse' }).click()
  await page.getByRole('button', { name: 'Reset' }).click()
  await page.waitForTimeout(100)
  expect(await readForm(page)).toEqual(changed)
})

test('a reset leaves the values to the app that leads them, tells it nothing and sends what is seen', async ({ page }) => {
  await open(page, 'forms/LedValues')
  const before = await readForm(page)
  await changeEverything(page)
  const changed = await readForm(page)
  const told = await page.getByText(/^Told/).innerText()
  await page.locator('form').evaluate((form) => form instanceof HTMLFormElement && form.reset())
  await page.waitForTimeout(100)
  expect(await readForm(page)).toEqual(changed)
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect.poll(() => readForm(page)).toEqual(before)
  await page.waitForTimeout(100)
  expect(await readForm(page)).toEqual(before)
  await expect(page.getByText(told)).toBeVisible()
})

test('a reset leaves the focus on the control that has it', async ({ page }) => {
  await open(page, 'forms/OwnValues')
  await changeEverything(page)
  for (const control of [page.getByRole('switch'), page.getByRole('radio', { name: 'Team' }), page.getByRole('combobox'), page.getByRole('slider')]) {
    await control.focus()
    await page.locator('form').evaluate((form) => form instanceof HTMLFormElement && form.reset())
    await page.waitForTimeout(50)
    await expect(control).toBeFocused()
  }
})

test('a reset takes the mistake of a field away together with its words', async ({ page }) => {
  await open(page, 'forms/Mistakes')
  const cover = page.getByRole('textbox', { name: 'Page' })
  const email = page.getByRole('textbox', { name: 'Email' })
  await cover.fill('page 12')
  await email.fill('ada')
  await email.press('Tab')
  await expect(page.getByText('It has a digit.')).toBeVisible()
  await expect(email).toHaveAttribute('aria-invalid', 'true')
  await cover.focus()
  await page.locator('form').evaluate((form) => form instanceof HTMLFormElement && form.reset())
  await expect(page.getByText('It has a digit.')).toHaveCount(0)
  await expect(page.locator('[aria-invalid]')).toHaveCount(0)
  await expect(cover).toHaveValue('cover')
  await expect(cover).toBeFocused()
  expect(await cover.evaluate((field) => field instanceof HTMLInputElement && field.validity.valid)).toBe(true)
})
