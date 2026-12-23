import { expect, test, type Page } from '@playwright/test'
import { openScene } from '../../../test/browser/behavior/open-scene'
import { readNaturalWidth, setRoom, sweepRow, type RowOrder, type RowState } from '../../../test/browser/behavior/row'

const CHIPS = Array.from({ length: 12 }, (_, index) => [11 - index])
const ROWS: readonly (readonly [id: string, order: RowOrder])[] = [
  ['chips', CHIPS],
  ['tools', [[9], [8, 7, 6], [5], [4], [3, 2], [1], [0]]],
  ['path', [[1], [2], [3], [4]]],
  ['beside', CHIPS],
]
const WIDE = 1600
const WIDTHS = Array.from({ length: 60 }, (_, index) => 1000 - index * 16.3)
const THERE_AND_BACK = [...WIDTHS, ...WIDTHS.toReversed()]

function listFaults(states: readonly RowState[]): readonly string[] {
  return states.flatMap(({ width, faults }) => faults.map((fault) => `${width.toFixed(1)}: ${fault}`))
}

function countStates(states: readonly RowState[]): number {
  return new Set(states.map(({ steps }) => steps)).size
}

async function gatherErrors(page: Page): Promise<() => Promise<readonly string[]>> {
  const errors = await page.evaluateHandle(() => {
    const messages: string[] = []
    addEventListener('error', (event) => messages.push(event instanceof ErrorEvent ? event.message : event.type))
    return messages
  })
  return () => errors.jsonValue()
}

for (const direction of ['ltr', 'rtl']) {
  for (const [id, order] of ROWS) {
    test(`${id} in ${direction} hide only what does not fit at every width`, async ({ page }) => {
      await openScene(page, 'overflow', { dir: direction })
      const states = await sweepRow(page, id, order, THERE_AND_BACK, 2)
      expect(listFaults(states)).toEqual([])
      expect(countStates(states)).toBeGreaterThan(3)
    })
  }
}

test('a row that changes its width in every frame never paints one that does not fit', async ({ page }) => {
  await openScene(page, 'overflow')
  const readErrors = await gatherErrors(page)
  const states = await sweepRow(page, 'chips', CHIPS, THERE_AND_BACK, 1)
  expect(listFaults(states)).toEqual([])
  expect(await readErrors()).toEqual([])
})

test('a row exactly as wide as its things hides none of them, also in a window that is still growing', async ({ page }) => {
  await openScene(page, 'overflow')
  await setRoom(page, WIDE)
  const width = await readNaturalWidth(page, 'swinging')
  for (const axes of [{}, { scaled: '' }]) {
    await openScene(page, 'overflow', axes)
    await setRoom(page, width)
    await expect(page.locator('#swinging [data-more]')).toBeHidden()
    await setRoom(page, width - 1)
    await expect(page.locator('#swinging [data-more]')).toBeVisible()
  }
})

for (const id of ['beside', 'filled']) {
  test(`${id} a title a row takes what the title leaves`, async ({ page }) => {
    await openScene(page, 'overflow')
    const steps: (number | undefined)[] = []
    for (const title of ['A title', 'A title that takes much of the line', 'A title']) {
      await page.locator(`#${id}-line b`).evaluate((element, text) => (element.textContent = text), title)
      const [state] = await sweepRow(page, id, CHIPS, [600])
      expect(state?.faults).toEqual([])
      steps.push(state?.steps)
    }
    expect(steps[1]).toBeGreaterThan(steps[0] ?? 12)
    expect(steps[2]).toBe(steps[0])
  })
}

test('things that come or grow push others out in the same frame', async ({ page }) => {
  await openScene(page, 'overflow')
  await setRoom(page, 500)
  const [before] = await sweepRow(page, 'chips', CHIPS, [500])
  for (const [button, order] of [
    ['#rename', CHIPS],
    ['#add', [[12], ...CHIPS]],
  ] as const) {
    await page.locator(button).evaluate((element) => element instanceof HTMLElement && element.click())
    const [state] = await sweepRow(page, 'chips', order, [500], 1)
    expect(state?.faults).toEqual([])
    expect(state?.steps).toBeGreaterThan(before?.steps ?? 0)
  }
})

test('a number that gets narrower as more hides comes to rest', async ({ page }) => {
  await openScene(page, 'overflow')
  const swings = await page.evaluate(async (widths) => {
    const [room, more] = [document.getElementById('room'), document.querySelector('#swinging [data-more]')]
    if (!room || !more) throw new Error('No row')
    const restless: number[] = []
    for (const width of widths) {
      room.style.width = `${width}px`
      const labels: (string | null)[] = []
      for (let frame = 0; frame < 10; frame += 1) {
        await new Promise((resolve) => requestAnimationFrame(resolve))
        labels.push(more.textContent)
      }
      if (new Set(labels.slice(5)).size > 1) restless.push(width)
    }
    return restless
  }, WIDTHS)
  expect(swings).toEqual([])
})

test('the focus of a hidden thing goes to the more button and back to the first thing that returns', async ({ page }) => {
  await openScene(page, 'overflow')
  await setRoom(page, WIDE)
  await page.getByRole('button', { name: 'Writing' }).first().focus()
  await setRoom(page, 400)
  await expect(page.locator('#chips [data-more]')).toBeFocused()
  await setRoom(page, 300)
  await expect(page.locator('#chips [data-more]')).toBeFocused()
  const [state] = await sweepRow(page, 'chips', CHIPS, [300])
  await setRoom(page, WIDE)
  await expect(page.locator('#chips button').nth(12 - (state?.steps ?? 0))).toBeFocused()
})

test('a row that was not drawn at first is measured when it appears', async ({ page }) => {
  await openScene(page, 'overflow')
  await page.locator('#room').evaluate((room) => room.style.setProperty('display', 'none'))
  await setRoom(page, 420)
  await page.locator('#room').evaluate((room) => room.style.removeProperty('display'))
  expect(listFaults(await sweepRow(page, 'chips', CHIPS, [420], 2))).toEqual([])
})
