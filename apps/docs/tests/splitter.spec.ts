import { expect, test, type Locator, type Page } from '@playwright/test'
import { box, edgeContext, settle, visit } from './helpers'

const EDGES = '/lab/edges'
const TOLERANCE = 0.6
const STEPS = 4
const LEAST = 48
const PULL = 30
const DRAG = 40
const HOLD = 3
const PULLED = 8
const FREE = 14

type Point = { readonly x: number; readonly y: number }

function splitter(page: Page): Locator {
  return page.getByRole('region', { name: 'Splitter', exact: true }).getByTestId('full').locator('[data-component="splitter"]').last()
}

function edge(page: Page, name: 'One' | 'Two'): Locator {
  return splitter(page).getByRole('separator', { name, exact: true })
}

async function sizes(page: Page): Promise<number[]> {
  return splitter(page).locator('> [data-slot="panel"]').evaluateAll((panels) => panels.map((panel) => Number.parseFloat(getComputedStyle(panel).width) || 0))
}

function thicknessOf(handle: Locator): Promise<number> {
  return handle.locator('[data-slot="bar"]').evaluate((bar) => Number.parseFloat(getComputedStyle(bar).width))
}

async function centerOf(target: Locator): Promise<Point> {
  const { x, y, width, height } = await box(target)
  return { x: x + width / 2, y: y + height / 2 }
}

async function catchEdge(page: Page, name: 'One' | 'Two', clicks = 1): Promise<Point> {
  const at = await centerOf(edge(page, name))
  await page.mouse.move(at.x, at.y)
  await page.mouse.down({ clickCount: clicks })
  return at
}

async function drag(page: Page, from: Point, by: number): Promise<void> {
  await page.mouse.move(from.x + by, from.y, { steps: STEPS })
}

async function pushToLeast(page: Page): Promise<void> {
  const at = await catchEdge(page, 'Two')
  await page.mouse.move(0, at.y, { steps: STEPS })
  await page.mouse.up()
  await settle(page)
}

function expectSizes(found: readonly number[], wanted: readonly number[]): void {
  expect(found).toHaveLength(wanted.length)
  found.forEach((size, index) => expect(Math.abs(size - (wanted[index] ?? 0)), `panel ${index}: ${size} px, wanted ${wanted[index]} px`).toBeLessThanOrEqual(TOLERANCE))
}

test.beforeEach(async ({ page }) => {
  await visit(page, EDGES)
  await splitter(page).evaluate((element) => element.scrollIntoView({ block: 'center' }))
})

test.describe('an edge that is dragged', () => {
  test('goes on with the pointer when its capture is lost, and stops with the button', async ({ page }) => {
    const [one = 0, two = 0, three = 0] = await sizes(page)
    const at = await catchEdge(page, 'Two')
    await drag(page, at, DRAG / 2)
    await edge(page, 'Two').evaluate((element) => element.releasePointerCapture(1))
    await drag(page, at, DRAG)
    expectSizes(await sizes(page), [one, two + DRAG, three - DRAG])
    await page.mouse.up()
    await drag(page, at, 3 * DRAG)
    expectSizes(await sizes(page), [one, two + DRAG, three - DRAG])
    await expect(edge(page, 'Two')).not.toHaveAttribute('data-dragging')
  })

  test('is free again when the release of the button never came', async ({ page }) => {
    const [one = 0, two = 0, three = 0] = await sizes(page)
    const at = await catchEdge(page, 'Two')
    await drag(page, at, DRAG)
    await edge(page, 'Two').evaluate((element) => {
      const swallow = (event: Event): void => event.stopImmediatePropagation()
      for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) window.addEventListener(name, swallow, { capture: true, once: true })
      element.releasePointerCapture(1)
    })
    await page.mouse.up()
    await drag(page, at, 2 * DRAG)
    await expect(edge(page, 'Two')).not.toHaveAttribute('data-dragging')
    const again = await catchEdge(page, 'Two')
    await drag(page, again, DRAG)
    await page.mouse.up()
    expectSizes(await sizes(page), [one, two + 2 * DRAG, three - 2 * DRAG])
  })

  test('follows the pointer over a selected text instead of dragging the text away', async ({ page }) => {
    const [one = 0, two = 0, three = 0] = await sizes(page)
    await page.evaluate(() => getSelection()?.selectAllChildren(document.body))
    const at = await catchEdge(page, 'Two')
    await drag(page, at, DRAG)
    await drag(page, at, 2 * DRAG)
    expectSizes(await sizes(page), [one, two + 2 * DRAG, three - 2 * DRAG])
    await page.mouse.up()
  })

  test('stays where it is when the button goes up outside of the window', async ({ page }) => {
    const at = await catchEdge(page, 'Two')
    await drag(page, at, DRAG)
    await page.mouse.move(at.x, -DRAG, { steps: STEPS })
    await page.mouse.up()
    const [one = 0, two = 0, three = 0] = await sizes(page)
    await expect(edge(page, 'Two')).not.toHaveAttribute('data-dragging')
    const again = await catchEdge(page, 'Two')
    await drag(page, again, DRAG)
    expectSizes(await sizes(page), [one, two + DRAG, three - DRAG])
    await page.mouse.up()
  })
})

test.describe('an edge that springs back', () => {
  test('stays at the end after two quick pulls and brings back the shares only on a double click', async ({ page }) => {
    const start = await sizes(page)
    await pushToLeast(page)
    const least = await sizes(page)
    expect(Math.abs((least[1] ?? 0) - LEAST)).toBeLessThanOrEqual(TOLERANCE)
    const first = await catchEdge(page, 'Two')
    await drag(page, first, -PULL)
    await page.mouse.up({ clickCount: 1 })
    await page.mouse.move(first.x, first.y)
    await page.mouse.down({ clickCount: 2 })
    await drag(page, first, -PULL)
    await page.mouse.up({ clickCount: 2 })
    expectSizes(await sizes(page), least)
    await settle(page)
    await edge(page, 'Two').dblclick()
    expectSizes(await sizes(page), start)
  })

  test('is caught in the middle of the way back and follows the pointer', async ({ page }) => {
    await pushToLeast(page)
    const [one = 0, two = 0, three = 0] = await sizes(page)
    for (let round = 0; round < 3; round += 1) {
      const at = await catchEdge(page, 'Two')
      await drag(page, at, -PULL)
      await page.mouse.up()
    }
    const at = await catchEdge(page, 'Two')
    await page.mouse.move(at.x + 1, at.y)
    const [, before = 0] = await sizes(page)
    await drag(page, at, DRAG)
    const after = await sizes(page)
    expect(Math.abs((after[1] ?? 0) - before - DRAG + 1)).toBeLessThanOrEqual(1)
    await page.mouse.up()
    expect(after[0]).toBeCloseTo(one, 0)
    expect((after[1] ?? 0) + (after[2] ?? 0)).toBeCloseTo(two + three, 0)
  })

  test('is caught right after its panel closed and opens the panel', async ({ page }) => {
    const [one = 0, two = 0, three = 0] = await sizes(page)
    const at = await catchEdge(page, 'One')
    await drag(page, at, -one)
    await page.mouse.up()
    const [closed] = await sizes(page)
    expect(closed).toBe(0)
    const again = await catchEdge(page, 'One')
    await drag(page, again, one)
    const opened = await sizes(page)
    expect(opened[0]).toBeGreaterThan(LEAST)
    expect((opened[0] ?? 0) + (opened[1] ?? 0)).toBeCloseTo(one + two, 0)
    expect(opened[2]).toBeCloseTo(three, 0)
    await page.mouse.up()
  })

  test('follows the pointer after the window changed on the way back', async ({ page }) => {
    await pushToLeast(page)
    const at = await catchEdge(page, 'Two')
    await drag(page, at, -PULL)
    await page.mouse.up()
    await page.setViewportSize({ width: 1000, height: 720 })
    await splitter(page).evaluate((element) => element.scrollIntoView({ block: 'center' }))
    const [one = 0, two = 0, three = 0] = await sizes(page)
    const again = await catchEdge(page, 'Two')
    await drag(page, again, DRAG)
    expectSizes(await sizes(page), [one, two + DRAG, three - DRAG])
    await page.mouse.up()
  })
})

test.describe('an edge with magnets', () => {
  test('is pulled to the half, holds there with a thicker bar and leaves it without a jump', async ({ page }) => {
    const two = edge(page, 'Two')
    const [one = 0, half = 0, rest = 0] = await sizes(page)
    expect(half).toBeCloseTo(rest, 1)
    const at = await catchEdge(page, 'Two')
    const sizeAt = async (away: number): Promise<number> => {
      await page.mouse.move(at.x + away, at.y)
      return ((await sizes(page))[1] ?? 0) - half
    }
    expect(await sizeAt(FREE)).toBeCloseTo(FREE, 1)
    const plain = await thicknessOf(two)
    await expect(two).not.toHaveAttribute('data-held')
    const pulled = await sizeAt(PULLED)
    expect(pulled).toBeLessThan(PULLED)
    expect(pulled).toBeGreaterThan(0)
    for (const away of [HOLD, 0, -HOLD]) {
      expect(await sizeAt(away)).toBeCloseTo(0, 1)
      await expect(two).toHaveAttribute('data-held', '')
    }
    expect(await thicknessOf(two)).toBeGreaterThan(plain)
    expect(await sizeAt(-PULLED)).toBeCloseTo(-pulled, 1)
    await expect(two).not.toHaveAttribute('data-held')
    expect(await sizeAt(-FREE)).toBeCloseTo(-FREE, 1)
    await sizeAt(HOLD)
    await page.mouse.up()
    expectSizes(await sizes(page), [one, half, rest])
    await expect(two).not.toHaveAttribute('data-held')
  })

  test('passes the half while Alt is down and is pulled again when the key goes up', async ({ page }) => {
    const [, half = 0] = await sizes(page)
    const at = await catchEdge(page, 'Two')
    await page.mouse.move(at.x + FREE, at.y)
    await page.keyboard.down('Alt')
    await page.mouse.move(at.x + HOLD, at.y)
    expect(((await sizes(page))[1] ?? 0) - half).toBeCloseTo(HOLD, 1)
    await expect(edge(page, 'Two')).not.toHaveAttribute('data-held')
    await page.keyboard.up('Alt')
    expect((await sizes(page))[1]).toBeCloseTo(half, 1)
    await expect(edge(page, 'Two')).toHaveAttribute('data-held', '')
    await page.mouse.up()
  })

  test('holds at every share given in snap', async ({ page }) => {
    const [, two = 0, three = 0] = await sizes(page)
    const at = await catchEdge(page, 'Two')
    for (const share of [1 / 4, 3 / 4]) {
      await page.mouse.move(at.x + (two + three) * share - two + HOLD, at.y)
      expect((await sizes(page))[1]).toBeCloseTo((two + three) * share, 0)
      await expect(edge(page, 'Two')).toHaveAttribute('data-held', '')
    }
    await page.mouse.up()
  })

  test('holds nowhere with an empty snap', async ({ page }) => {
    const handle = page.getByRole('region', { name: 'Splitter', exact: true }).getByTestId('full').getByRole('separator', { name: 'Long text', exact: true })
    const width = (): Promise<number> => handle.evaluate((element) => Number.parseFloat(getComputedStyle(element.previousElementSibling ?? element).width))
    const half = await width()
    const at = await centerOf(handle)
    await page.mouse.move(at.x, at.y)
    await page.mouse.down()
    for (const away of [1, 2, HOLD]) {
      await page.mouse.move(at.x + away, at.y)
      expect((await width()) - half).toBeCloseTo(away, 1)
      await expect(handle).not.toHaveAttribute('data-held')
    }
    await page.mouse.up()
  })
})

test.describe('two edges under two fingers', () => {
  test.use(edgeContext({ media: 'touch' }))

  test('move one at a time: the first finger keeps its edge and the second edge works after it', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'touches of two fingers go through CDP')
    const cdp = await page.context().newCDPSession(page)
    const [one = 0, two = 0, three = 0] = await sizes(page)
    const first = await centerOf(edge(page, 'One'))
    const second = await centerOf(edge(page, 'Two'))
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: readonly (Point & { readonly id: number })[]): Promise<unknown> =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map((point) => ({ ...point })) })
    await touch('touchStart', [{ ...first, id: 0 }])
    await touch('touchStart', [{ ...first, id: 0 }, { ...second, id: 1 }])
    await touch('touchMove', [{ x: first.x + DRAG, y: first.y, id: 0 }, { x: second.x + DRAG, y: second.y, id: 1 }])
    expectSizes(await sizes(page), [one + DRAG, two - DRAG, three])
    await touch('touchEnd', [])
    await touch('touchStart', [{ ...second, id: 0 }])
    await touch('touchMove', [{ x: second.x + DRAG, y: second.y, id: 0 }])
    await touch('touchEnd', [])
    expectSizes(await sizes(page), [one + DRAG, two, three - DRAG])
    await expect(splitter(page).locator('[data-dragging]')).toHaveCount(0)
  })
})
