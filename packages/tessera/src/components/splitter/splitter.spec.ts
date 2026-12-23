import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'


const NEAR = 8
const LEAST = 160
const WAY = 37
const HOLD = 3
const PIXEL = 0.6

const edgeOf = (page: Page, name: string): Locator => page.getByRole('separator', { name, exact: true })

async function panesOf(edge: Locator): Promise<{ readonly first: number; readonly whole: number }> {
  return edge.evaluate((separator) => {
    const split = separator.closest("[data-block='split']")
    const length = separator.getAttribute('aria-orientation') === 'vertical' ? 'width' : 'height'
    const sizeOf = (element: Element | null | undefined): number => element?.getBoundingClientRect()[length] ?? 0
    return { first: sizeOf(split?.previousElementSibling), whole: sizeOf(split?.parentElement) - sizeOf(split) }
  })
}

async function grab(page: Page, edge: Locator, clickCount = 1): Promise<{ readonly x: number; readonly y: number }> {
  const { x, y, width, height } = (await edge.locator('xpath=ancestor::div[1]').boundingBox()) ?? { x: 0, y: 0, width: 0, height: 0 }
  const at = { x: x + width / 2, y: y + height / 2 }
  await page.mouse.move(at.x, at.y)
  await page.mouse.down({ clickCount })
  return at
}

async function expectFirst(edge: Locator, size: number): Promise<void> {
  const { first } = await panesOf(edge)
  expect(Math.abs(first - size), `${first} px instead of ${size}`).toBeLessThan(PIXEL)
}

test('splitter names its edge after the first pane and tells the share', async ({ page }) => {
  await open(page, 'splitter/Preview')
  const layers = edgeOf(page, 'Layers')
  await expect(layers).toHaveAttribute('aria-orientation', 'vertical')
  await expect(layers).toHaveAttribute('aria-valuenow', '38')
  await expect(edgeOf(page, 'Page 3')).toHaveAttribute('aria-orientation', 'horizontal')
  const pane = await layers.getAttribute('aria-controls')
  await expect(page.locator(`[id="${pane}"]`)).toContainText('Sound effects')
})

for (const [name, dir, right, down] of [
  ['Layers', 'ltr', 1, 0],
  ['Layers', 'rtl', -1, 0],
  ['Page 3', 'ltr', 0, 1],
] as const) {
  test(`splitter goes with the hand one to one: ${name}, ${dir}`, async ({ page }) => {
    await open(page, 'splitter/Preview', { dir })
    const edge = edgeOf(page, name)
    const { first, whole } = await panesOf(edge)
    const at = await grab(page, edge)
    for (const way of [WAY, WAY + 1]) {
      await page.mouse.move(at.x + right * way, at.y + down * way)
      await expectFirst(edge, first + way)
    }
    await page.mouse.up()
    await expectFirst(edge, first + WAY + 1)
    await expect(edge).toHaveAttribute('aria-valuenow', String(Math.round(((first + WAY + 1) / whole) * 100)))
  })
}

test('splitter holds at a quarter, a half and three quarters, and passes them with Alt', async ({ page }) => {
  await open(page, 'splitter/Preview')
  const layers = edgeOf(page, 'Layers')
  const { first, whole } = await panesOf(layers)
  const at = await grab(page, layers)
  for (const share of [0.25, 0.5, 0.75]) {
    await page.mouse.move(at.x + share * whole - first + HOLD, at.y)
    await expectFirst(layers, share * whole)
  }
  await page.keyboard.down('Alt')
  await page.mouse.move(at.x + 0.5 * whole - first + HOLD, at.y)
  await expectFirst(layers, 0.5 * whole + HOLD)
  await page.keyboard.up('Alt')
  await page.mouse.up()
})

test('splitter stops at the least sizes and closes a pane past a half of its own', async ({ page }) => {
  await open(page, 'splitter/Closing')
  const details = edgeOf(page, 'Details')
  const { first, whole } = await panesOf(details)
  const at = await grab(page, details)
  for (const [hand, size] of [
    [whole, whole - LEAST],
    [LEAST - NEAR, LEAST],
    [LEAST / 2 - NEAR, 0],
    [LEAST / 2 + NEAR, LEAST],
    [0, 0],
  ] as const) {
    await page.mouse.move(at.x - first + hand, at.y)
    await expectFirst(details, size)
  }
  await page.mouse.up()
  await expect(details).toHaveAttribute('aria-valuenow', '0')
  await expect(page.getByText('24 pages')).toBeHidden()
  const closed = await grab(page, details)
  await page.mouse.move(closed.x + first, at.y)
  await page.mouse.up()
  await expectFirst(details, first)
})

test('splitter gives the old share back on Escape', async ({ page }) => {
  await open(page, 'splitter/Preview')
  const layers = edgeOf(page, 'Layers')
  const { first } = await panesOf(layers)
  const at = await grab(page, layers)
  await page.mouse.move(at.x + WAY, at.y, { steps: 4 })
  await page.keyboard.press('Escape')
  await expectFirst(layers, first)
  await expect(layers).toHaveAttribute('aria-valuenow', '38')
  await page.mouse.move(at.x + 2 * WAY, at.y)
  await page.mouse.up()
  await expectFirst(layers, first)
})

test('splitter brings the first share back on a double click, not on two quick pulls', async ({ page }) => {
  await open(page, 'splitter/Preview')
  const layers = edgeOf(page, 'Layers')
  const { first } = await panesOf(layers)
  const pressTwice = async (way: number): Promise<void> => {
    for (const clickCount of [1, 2]) {
      const at = await grab(page, layers, clickCount)
      await page.mouse.move(at.x + way, at.y)
      await page.mouse.up({ clickCount })
    }
  }
  await pressTwice(WAY)
  await expectFirst(layers, first + 2 * WAY)
  await pressTwice(0)
  await expectFirst(layers, first)
})

test('splitter saves once, when the hand lets go', async ({ page }) => {
  await open(page, 'splitter/Saved')
  const before = edgeOf(page, 'Before')
  const at = await grab(page, before)
  await page.mouse.move(at.x - 3 * WAY, at.y, { steps: 5 })
  await expect(page.getByText('Saved: 50%', { exact: true })).toBeVisible()
  await page.mouse.up()
  const now = await before.getAttribute('aria-valuenow')
  expect(Number(now)).toBeLessThan(45)
  await expect(page.getByText(`Saved: ${now}%`, { exact: true })).toBeVisible()
})

for (const [dir, forward, back] of [
  ['ltr', 'ArrowRight', 'ArrowLeft'],
  ['rtl', 'ArrowLeft', 'ArrowRight'],
] as const) {
  test(`splitter goes by keys, ${dir}`, async ({ page }) => {
    await open(page, 'splitter/Closing', { dir })
    const details = edgeOf(page, 'Details')
    const { first, whole } = await panesOf(details)
    const pressAll = async (sizes: Readonly<Record<string, number>>): Promise<void> => {
      for (const [key, size] of Object.entries(sizes)) {
        await page.keyboard.press(key)
        await expectFirst(details, size)
      }
    }
    await details.focus()
    await pressAll({ [forward]: first + NEAR, [back]: first, ArrowDown: first, [`Shift+${forward}`]: first + 10 * NEAR, End: whole - LEAST, Home: LEAST, Enter: 0 })
    await pressAll({ [back]: 0, Enter: LEAST, 'Shift+Enter': 0, [forward]: LEAST })
  })
}

test('splitter closes a pane for the app, and a lost focus goes to the edge', async ({ page }) => {
  await open(page, 'splitter/Preview')
  const layers = edgeOf(page, 'Layers')
  const typed = page.getByRole('textbox', { name: 'Name of the page' })
  await typed.focus()
  await layers.evaluate((separator) => separator.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })))
  await expect(typed).toBeHidden()
  await expect(layers).toBeFocused()
  await open(page, 'splitter/Closing')
  const { first } = await panesOf(edgeOf(page, 'Details'))
  await page.getByRole('button', { name: 'Hide the details' }).click()
  await expect(page.getByText('24 pages')).toBeHidden()
  await page.getByRole('button', { name: 'Show the details' }).click()
  await expectFirst(edgeOf(page, 'Details'), first)
})

test('splitter shows a ring to the keyboard and only a line to the hand', async ({ page }) => {
  await open(page, 'splitter/Preview')
  const layers = edgeOf(page, 'Layers')
  const look = async (): Promise<readonly boolean[]> =>
    layers.evaluate((element) => [getComputedStyle(element.nextElementSibling ?? element).opacity !== '0', element.matches(':focus-visible')])
  expect(await look()).toEqual([false, false])
  await grab(page, layers)
  await page.mouse.up()
  await expect(layers).toBeFocused()
  expect(await look()).toEqual([true, false])
  await page.mouse.move(0, 0)
  await expect.poll(look).toEqual([false, false])
  await page.getByRole('checkbox', { name: 'Paper' }).focus()
  await page.keyboard.press('Tab')
  await expect(layers).toBeFocused()
  expect(await look()).toEqual([true, true])
})
