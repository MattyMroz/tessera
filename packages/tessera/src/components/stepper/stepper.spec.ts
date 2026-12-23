import { expect, test, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

type Place = { readonly start: number; readonly end: number; readonly middle: number }

function readPlaces(page: Page, name: string, side: 'x' | 'y', part: string): Promise<readonly Place[]> {
  return page
    .getByRole('list', { name })
    .locator(part)
    .evaluateAll((things, axis) => {
      const [start, end, across, far] = axis === 'x' ? (['left', 'right', 'top', 'bottom'] as const) : (['top', 'bottom', 'left', 'right'] as const)
      return things.map((thing) => {
        const box = thing.getBoundingClientRect()
        return { start: box[start], end: box[end], middle: (box[across] + box[far]) / 2 }
      })
    }, side)
}

test('stepper names the current step and the finished ones', async ({ page }) => {
  await open(page, 'stepper/Preview')
  const steps = page.getByRole('list', { name: 'Order' }).getByRole('listitem')
  await expect(steps.nth(1)).toContainText('Address Done')
  await expect(steps.nth(2)).toHaveAttribute('aria-current', 'step')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(steps.nth(2)).toContainText('Payment Done')
  await expect(steps.nth(2)).not.toHaveAttribute('aria-current')
  await expect(steps.nth(3)).toHaveAttribute('aria-current', 'step')
})

for (const [demo, name, side] of [
  ['stepper/Extremes', 'Uneven words', 'x'],
  ['stepper/InNarrowCard', 'Order', 'y'],
  ['stepper/OnlyTitles', 'Chapter 13', 'y'],
] as const) {
  test(`stepper keeps the marks and the rails of "${name}" on one line with even gaps`, async ({ page }) => {
    await open(page, demo)
    const marks = await readPlaces(page, name, side, "[data-block='mark']")
    const rails = await readPlaces(page, name, side, "[data-part='window']")
    expect(rails).toHaveLength(marks.length - 1)
    for (const thing of [...marks, ...rails]) expect(thing.middle).toBeCloseTo(marks[0]?.middle ?? 0, 1)
    rails.forEach((rail, place) => {
      expect(rail.start - (marks[place]?.end ?? 0)).toBeCloseTo(8, 1)
      expect((marks[place + 1]?.start ?? 0) - rail.end).toBeCloseTo(8, 1)
      expect(rail.end - rail.start).toBeGreaterThanOrEqual(16)
    })
  })
}
