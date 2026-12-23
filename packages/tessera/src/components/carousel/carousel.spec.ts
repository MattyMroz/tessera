import { expect, test, type Locator, type Page } from '@playwright/test'
import { addressOf, open } from '../../../test/browser/open'
import { readTip } from '../../../test/browser/picture'

const LAST = 5
const REST = 200

function named(page: Page, name: string): Locator {
  return page.getByRole('button', { name, exact: true })
}

function things(page: Page): Locator {
  return page.locator("section [data-block='view'] [role='group']")
}

function row(page: Page): Locator {
  return page.locator("section [data-block='view'] > [data-part='content']")
}

function dots(page: Page): Locator {
  return page.locator("[data-part='dot']")
}

async function expectAt(page: Page, index: number): Promise<void> {
  await expect(dots(page).nth(index)).toHaveAttribute('aria-current', 'true')
  const readAway = (): Promise<number> =>
    things(page)
      .nth(index)
      .evaluate((thing) => {
        const port = thing.closest("[data-part='content']")
        if (!port) throw new Error('The thing stands in no view')
        const [inner, outer] = [thing.getBoundingClientRect(), port.getBoundingClientRect()]
        const [start, end] = [Math.abs(port.scrollLeft), port.scrollWidth - port.clientWidth]
        const middle = start < 1 || end - start < 1 ? 0 : inner.left + inner.width / 2 - outer.left - outer.width / 2
        return Math.round(Math.abs(middle))
      })
  await expect.poll(readAway).toBeLessThanOrEqual(1)
}

async function pull(page: Page, way: number, rest: number): Promise<void> {
  const box = await row(page).boundingBox()
  if (!box) throw new Error('Nothing to pull')
  const [x, y] = [box.x + box.width / 2, box.y + 60]
  await page.mouse.move(x, y)
  await page.mouse.down()
  for (let step = 1; step <= 8; step += 1) await page.mouse.move(x + (way * step) / 8, y)
  await page.waitForTimeout(rest)
  await page.mouse.up()
}

test.beforeEach(({ page }) => page.setViewportSize({ width: 560, height: 480 }))

test('carousel goes on by one with its arrows, and the one at the end is off and keeps the focus', async ({ page }) => {
  await open(page, 'carousel/Preview')
  await expect(named(page, 'Previous')).toBeDisabled()
  await named(page, 'Next').click()
  await expectAt(page, 1)
  await named(page, 'Next').focus()
  for (let step = 1; step < LAST; step += 1) await page.keyboard.press('Enter')
  await expectAt(page, LAST)
  await expect(named(page, 'Next')).toBeDisabled()
  await expect(named(page, 'Next')).toBeFocused()
  await page.keyboard.press('Enter')
  await expectAt(page, LAST)
})

test('carousel goes to the thing of a dot and says where it is', async ({ page }) => {
  await open(page, 'carousel/Preview')
  await named(page, '4 of 6').click()
  await expectAt(page, 3)
  await expect(page.locator('[aria-live]').filter({ hasText: '4 of 6' })).toHaveCount(1)
  await expect(page.getByRole('region', { name: 'New covers' })).toBeVisible()
  await expect(page.getByRole('group', { name: '4 of 6' }).getByRole('img', { name: 'Lights in the harbor' })).toBeVisible()
})

for (const [dir, onward, back] of [
  ['ltr', 'ArrowRight', 'ArrowLeft'],
  ['rtl', 'ArrowLeft', 'ArrowRight'],
] as const) {
  test(`carousel answers the arrows, Home and End in ${dir}`, async ({ page }) => {
    await open(page, 'carousel/Preview', { dir })
    await row(page).focus()
    await page.keyboard.press(onward)
    await expectAt(page, 1)
    await page.keyboard.press(onward)
    await expectAt(page, 2)
    await page.keyboard.press(back)
    await expectAt(page, 1)
    await page.keyboard.press('End')
    await expectAt(page, LAST)
    await page.keyboard.press('Home')
    await expectAt(page, 0)
  })

  test(`carousel points its buttons where they go in ${dir}, before any script runs`, async ({ page }) => {
    await page.route('/main.js', (route) => route.abort())
    await page.goto(`${addressOf('carousel/Preview', { dir })}&server`)
    expect(await readTip(page, named(page, 'Next').locator('svg'))).toBe(dir === 'rtl' ? 'left' : 'right')
    expect(await readTip(page, named(page, 'Previous').locator('svg'))).toBe(dir === 'rtl' ? 'right' : 'left')
  })
}

test('carousel follows the mouse that pulls it and lands on the nearest thing, or further after a push', async ({ page }) => {
  await open(page, 'carousel/Preview')
  await pull(page, -200, REST)
  await expectAt(page, 1)
  await pull(page, 60, REST)
  await expectAt(page, 1)
  await pull(page, 60, 0)
  await expectAt(page, 0)
  await pull(page, 200, 0)
  await expectAt(page, 0)
})

test('carousel takes no click at the end of a pull and takes it after none', async ({ page }) => {
  await open(page, 'carousel/Extremes')
  const [read, clicked] = [named(page, 'Read'), page.evaluateHandle(() => ({ count: 0 }))]
  await read.evaluate((button, seen) => button.addEventListener('click', () => (seen.count += 1)), await clicked)
  await read.focus()
  const box = await read.boundingBox()
  if (!box) throw new Error('Nothing to pull')
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  await page.mouse.move(x, y)
  await page.mouse.down()
  for (let step = 1; step <= 4; step += 1) await page.mouse.move(x - 4 * step, y)
  await page.mouse.up()
  expect(await (await clicked).evaluate(({ count }) => count)).toBe(0)
  await read.click()
  expect(await (await clicked).evaluate(({ count }) => count)).toBe(1)
})

test('carousel follows the page when the focus or a scroll moves it', async ({ page }) => {
  await open(page, 'carousel/Extremes')
  await named(page, 'Read').focus()
  await expect(dots(page).nth(1)).toHaveAttribute('aria-current', 'true')
  await open(page, 'carousel/Preview')
  await row(page).evaluate((view) => view.scrollTo({ left: 660, behavior: 'smooth' }))
  await expectAt(page, 2)
})

test('carousel led by the app goes where the app sends it and tells where it went', async ({ page }) => {
  await open(page, 'carousel/Led')
  const middle = page.getByText('In the middle')
  await named(page, 'Fourth').click()
  await expectAt(page, 3)
  await named(page, 'Next').click()
  await expectAt(page, 4)
  await expect(middle).toHaveText('In the middle: A quiet morning')
  await row(page).evaluate((view) => view.scrollTo({ left: 230, behavior: 'smooth' }))
  await expectAt(page, 1)
  await expect(middle).toHaveText('In the middle: The first snow')
  await named(page, 'First').click()
  await expectAt(page, 0)
  await expect(middle).toHaveText('In the middle: Night train')
})

test('carousel keeps its thing in the middle when its place gets narrower', async ({ page }) => {
  await open(page, 'carousel/Preview')
  await named(page, '3 of 6').click()
  await expectAt(page, 2)
  for (const width of [360, 900, 420]) {
    await page.setViewportSize({ width, height: 640 })
    await expect(page.getByRole('group', { name: '3 of 6' })).toBeInViewport({ ratio: 0.99 })
  }
  await expectAt(page, 2)
})

test('carousel counts instead of drawing many dots', async ({ page }) => {
  await open(page, 'carousel/Many')
  await expect(dots(page)).toHaveCount(0)
  await named(page, 'Next').click()
  await expect(page.locator("[data-block='swap']")).toContainText('2 of 24')
  await expect(page.getByRole('group', { name: '2 of 24', exact: true })).toBeInViewport({ ratio: 0.99 })
})

test('carousel with one thing has no arrows', async ({ page }) => {
  await open(page, 'carousel/Extremes')
  await expect(page.getByRole('region', { name: 'One thing' }).getByRole('button')).toHaveCount(0)
})
