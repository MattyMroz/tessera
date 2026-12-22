import { expect, test, type Locator, type Page } from '@playwright/test'
import { settle, visit } from './helpers'

const CENTRE_TOLERANCE = 0.01
const DOT_SHARE = 0.4
const DOT = '[data-recipe="indicator"][data-variant="dot"]'

function group(page: Page, size: string): Locator {
  return page.getByTestId(`radio-group-${size}`)
}

test.beforeEach(async ({ page }) => {
  await visit(page, '/lab/components')
})

test('shows the dot only in the chosen circle, in its centre and in one proportion at every size, without a transform at rest', async ({ page }) => {
  await settle(page)
  for (const size of ['xs', 'sm', 'md', 'lg', 'xl']) {
    const dots = await group(page, size)
      .getByRole('radio')
      .evaluateAll(
        (radios, selector) => radios.map((radio) => ({ scale: getComputedStyle(radio.querySelector(selector) as Element).scale, transform: getComputedStyle(radio.querySelector(selector) as Element).transform })),
        DOT,
      )
    const hidden = { scale: '0', transform: 'none' }
    expect(dots, size).toEqual([hidden, { scale: 'none', transform: 'none' }, hidden, hidden])
    const seen = await group(page, size)
      .getByRole('radio', { checked: true })
      .evaluate((radio, selector) => {
        const outer = radio.getBoundingClientRect()
        const dot = (radio.querySelector(`${selector} > svg > circle`) as Element).getBoundingClientRect()
        return { dx: dot.left + dot.width / 2 - (outer.left + outer.width / 2), dy: dot.top + dot.height / 2 - (outer.top + outer.height / 2), across: dot.width / outer.width, down: dot.height / outer.height }
      }, DOT)
    expect(Math.abs(seen.dx), `${size} centred across`).toBeLessThanOrEqual(CENTRE_TOLERANCE)
    expect(Math.abs(seen.dy), `${size} centred down`).toBeLessThanOrEqual(CENTRE_TOLERANCE)
    expect(Math.abs(seen.across - DOT_SHARE), `${size} proportion across`).toBeLessThanOrEqual(CENTRE_TOLERANCE)
    expect(Math.abs(seen.down - DOT_SHARE), `${size} proportion down`).toBeLessThanOrEqual(CENTRE_TOLERANCE)
  }
})

test('moves the choice with the arrows and from a click on a label, never moving the dot between options', async ({ page }) => {
  const options = group(page, 'lg').getByRole('radio')
  await options.nth(1).focus()
  await page.keyboard.press('ArrowDown')
  await expect(options.nth(2)).toHaveAttribute('aria-checked', 'true')
  await group(page, 'lg').getByText('Fast', { exact: true }).click()
  await expect(options.nth(0)).toHaveAttribute('aria-checked', 'true')
  expect(await options.nth(2).evaluate((radio, selector) => getComputedStyle(radio.querySelector(selector) as Element).scale, DOT)).toBe('0')
})

test('presses the circle like a button and grows the dot on the elastic curve of the engine', async ({ page }) => {
  const target = group(page, 'lg').getByRole('radio').nth(2)
  await target.scrollIntoViewIfNeeded()
  const rect = await target.boundingBox()
  if (!rect) throw new Error('no radio')
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2)
  await page.mouse.down()
  await expect(target).toHaveAttribute('data-pressing', '')
  await page.mouse.up()
  const growth = await target.evaluate((radio, selector) => {
    const dot = radio.querySelector(selector) as Element
    const probe = document.createElement('span')
    probe.style.transitionTimingFunction = 'var(--ts-motion-ease-elastic)'
    radio.append(probe)
    const engine = getComputedStyle(probe).transitionTimingFunction
    probe.remove()
    return { easing: getComputedStyle(dot).transitionTimingFunction, engine }
  }, DOT)
  expect(growth.easing).toBe(growth.engine)
})
