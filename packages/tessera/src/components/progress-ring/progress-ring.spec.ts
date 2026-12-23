import { expect, test, type Locator } from '@playwright/test'
import { open } from '../../../test/browser/open'

function readTurn(ring: Locator): Promise<number> {
  return ring.evaluate((bar) => {
    const degrees = (element: Element | null, pseudo?: string): number => (element ? Number.parseFloat(getComputedStyle(element, pseudo).rotate) || 0 : Number.NaN)
    return (degrees(bar.querySelector("[data-part='half']"), '::before') + degrees(bar.querySelector("[data-part='turn']"))) / 360
  })
}

test('progress ring gives a reader its name and its number, and no number when nobody knows it', async ({ page }) => {
  await open(page, 'progress-ring/Preview')
  const checked = page.getByRole('progressbar', { name: 'Checked' })
  await expect(checked).toHaveAttribute('aria-valuetext', '3/5')
  await expect(checked).toHaveAttribute('aria-valuenow', '3')
  await expect(checked).toHaveAttribute('aria-valuemax', '5')
  await expect(page.getByRole('progressbar', { name: 'Uploading' })).not.toHaveAttribute('aria-valuenow')
})

test('progress ring closes only when everything is done', async ({ page }) => {
  await open(page, 'progress-ring/Extremes')
  const read = (name: string): Promise<number> => readTurn(page.getByRole('progressbar', { name, exact: true }).locator("[data-block='bar']"))
  expect(await read('Nothing yet')).toBe(0)
  expect(await read('A crumb')).toBeGreaterThan(0)
  expect(await read('Almost')).toBeLessThan(0.97)
  expect(await read('Everything')).toBe(1)
  expect(await read('More than everything')).toBe(1)
})

test('progress ring moves only by turning', async ({ page }) => {
  await open(page, 'progress-ring/Preview')
  const ring = page.getByRole('progressbar', { name: 'Translated' })
  await page.getByRole('button').click()
  const moved = await ring.evaluate((root) =>
    root.getAnimations({ subtree: true }).map((run) => (run instanceof CSSTransition ? run.transitionProperty : 'other')),
  )
  expect(moved.length).toBeGreaterThan(0)
  expect([...new Set(moved)]).toEqual(['rotate'])
  await expect(ring).toHaveAttribute('aria-valuetext', '61%')
})
