import { expect, test, type Page } from '@playwright/test'
import { openScene } from '../../test/browser/behavior/open-scene'
import { open } from '../../test/browser/open'

function listenForWarnings(page: Page): readonly string[] {
  const warnings: string[] = []
  page.on('console', (message) => message.type() === 'warning' && message.text().includes('tessera.css') && warnings.push(message.text()))
  return warnings
}

test('a page without the styles has only zeros and says so once, and with them a missing variable is a mistake', async ({ page }) => {
  const warnings = listenForWarnings(page)
  await openScene(page, 'pillar')
  await expect(page.getByTitle('without styles')).toHaveText('0 | 0')
  await expect(page.getByTitle('with styles')).toHaveText(/^36 \| Error: --ts-motion-gone/)
  expect(warnings).toHaveLength(1)
})

test('an app whose styles did not load still works', async ({ page }) => {
  const warnings = listenForWarnings(page)
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(String(error)))
  await page.route('/tessera.css', (route) => route.abort())
  await open(page, 'directions/Whole')
  await page.getByRole('radio', { name: 'Last' }).click()
  await expect(page.getByRole('radio', { name: 'Last' })).toBeChecked()
  await page.getByRole('slider').press('ArrowRight')
  await expect(page.getByRole('slider')).toHaveAttribute('aria-valuenow', '41')
  for (const [name, role] of [
    ['Menu', 'menu'],
    ['Dialog', 'dialog'],
  ] as const) {
    await page.getByRole('button', { name, exact: true }).click()
    await expect(page.getByRole(role)).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole(role)).toHaveCount(0)
  }
  await page.getByRole('combobox').click()
  await page.getByRole('option', { name: 'Two' }).click()
  await expect(page.getByRole('combobox').locator("[data-part='shown']")).toHaveText('Two')
  expect(problems).toEqual([])
  expect(warnings).toHaveLength(1)
})
