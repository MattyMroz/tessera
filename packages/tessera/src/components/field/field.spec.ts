import { expect, test, type Locator } from '@playwright/test'
import { open } from '../../../test/browser/open'

const NAMED = ":is([role='radiogroup'], [role='group'], [role='combobox'], [role='slider'], [role='switch'], input:not([aria-hidden])):not([role='group'] *)"
const USABLE = ":is(button, input, [role='slider'], [role='checkbox'], [role='switch'], [role='radio'])"
const OFF = ":is(:disabled, [aria-disabled='true'], [data-disabled])"

function readPlate(control: Locator): Promise<string | undefined> {
  return control.evaluate((element) => {
    const cell = element.closest("[data-block='box']")?.querySelector("[data-block='cell']")
    return cell ? getComputedStyle(cell).backgroundColor : undefined
  })
}

test('field names its control, describes it and gives it a click on the name', async ({ page }) => {
  await open(page, 'field/Preview')
  const title = page.getByRole('textbox', { name: 'Title' })
  await expect(title).toHaveAccessibleDescription('Readers see it on the cover.')
  await page.getByText('Title', { exact: true }).click()
  await expect(title).toBeFocused()
})

test('field names a group of tiles', async ({ page }) => {
  await open(page, 'field/Preview')
  await expect(page.getByRole('radiogroup', { name: 'Readers' })).toHaveAccessibleDescription('You can change it later.')
})

test('field puts the mistake in the place of the hint and moves nothing', async ({ page }) => {
  await open(page, 'field/Preview')
  const title = page.getByRole('textbox', { name: 'Title' })
  const after = page.getByText('Readers', { exact: true })
  const before = await after.boundingBox()
  await title.fill('Night train to the end of the line')
  await expect(page.getByText('Too long by 10.')).toBeVisible()
  await expect(page.getByText('Readers see it on the cover.')).toBeHidden()
  await expect(title).toHaveAttribute('aria-invalid', 'true')
  await expect(title).toHaveAccessibleDescription(/Too long by 10\./)
  expect(await after.boundingBox()).toEqual(before)
})

test('field shows the words of the browser when it is left and takes them back once they are wrong', async ({ page }) => {
  await open(page, 'field/Checked')
  const email = page.getByRole('textbox', { name: 'Email' })
  const hint = page.getByText('They have to confirm this address.')
  await email.fill('ada')
  await expect(hint).toBeVisible()
  await email.press('Tab')
  await expect(hint).toBeHidden()
  await expect(email).toHaveAttribute('aria-invalid', 'true')
  await email.fill('ada@tessera.example')
  await email.press('Tab')
  await expect(hint).toBeVisible()
})

test('field gives its whole width to everything but signs and buttons', async ({ page }) => {
  await open(page, 'fields/Widths')
  const narrow = await page.locator("[data-block='surface'] [data-block='group'] > [data-block='field']").evaluateAll((fields) =>
    fields.flatMap((field) => {
      const slot = field.querySelector(":scope > [data-slot='control']")
      const [inner = 0, outer = 0] = [slot?.firstElementChild, slot].map((one) => one?.getBoundingClientRect().width)
      return outer - inner > 1 ? [field.querySelector('label')?.textContent] : []
    }),
  )
  expect(narrow).toEqual(['Box', 'Switch', 'Button'])
})

test('field with a mistake tells it to every control, and each of them says the words of the mistake', async ({ page }) => {
  await open(page, 'fields/Wrong')
  const controls = page.locator(NAMED)
  await expect(controls).toHaveCount(9)
  for (const control of await controls.all()) {
    await expect(control).toHaveAccessibleDescription(/It is wrong/)
    if ((await control.getAttribute('role')) !== 'group') await expect(control).toHaveAttribute('aria-invalid', 'true')
  }
})

test('field with a mistake paints a select like an input', async ({ page }) => {
  await open(page, 'fields/Wrong')
  const red = await readPlate(page.getByRole('textbox', { name: 'Input' }))
  expect(red).toBeDefined()
  expect(await readPlate(page.getByRole('combobox'))).toBe(red)
})

test('field that is off turns off everything in it, also a button at the end of an input and in its row', async ({ page }) => {
  await open(page, 'fields/Off')
  await expect(page.locator(`${USABLE}:not(${OFF})`)).toHaveCount(0)
  for (const name of ['In the row', 'At the end']) await page.getByRole('button', { name }).click({ force: true })
  await expect(page.getByText('Used 0 times')).toBeVisible()
})

test('field shows the words of the app', async ({ page }) => {
  await open(page, 'field/Checked')
  await page.getByRole('textbox', { name: 'Page' }).fill('my page')
  await page.keyboard.press('Tab')
  await expect(page.getByText('Use only letters, digits and dashes.')).toBeVisible()
})
