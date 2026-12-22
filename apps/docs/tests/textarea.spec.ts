import { expect, test, type Locator, type Page } from '@playwright/test'
import { box, visit } from './helpers'

const PAGE = '/lab/components'
const EDGES = '/lab/edges'
const TOLERANCE = 0.5
const PULL = 20
const FAR = 400
const LEAST_LINES = 3
const MOST_LINES = 5
const MIN_LINES = 3
const MAX_ROWS = 4
const TYPED_LINES = 9
const TEXTAREA_NODES = 2

function section(page: Page): Locator {
  return page.getByRole('region', { name: 'Textarea', exact: true })
}

function hostOf(textarea: Locator): Locator {
  return textarea.locator('xpath=..')
}

function narrowEdge(page: Page, name: string): Locator {
  return section(page).getByTestId('narrow').getByRole('textbox', { name, exact: true })
}

function countOf(textarea: Locator): Locator {
  return textarea.locator('xpath=ancestor::*[@data-component="textarea"]').locator('[data-slot="count"]')
}

type Metrics = { height: number; leading: number; padding: number; scroll: number; client: number }

function metricsOf(textarea: Locator): Promise<Metrics> {
  return textarea.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      height: element.getBoundingClientRect().height,
      leading: Number.parseFloat(style.lineHeight),
      padding: Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom),
      scroll: element.scrollHeight,
      client: element.clientHeight,
    }
  })
}

async function typeLines(page: Page, textarea: Locator, count: number): Promise<void> {
  await textarea.click()
  await page.keyboard.press('Control+End')
  for (let line = 0; line < count; line += 1) await page.keyboard.press('Enter')
}

test.describe('on the components page', () => {
  test.beforeEach(async ({ page }) => {
    await visit(page, PAGE)
  })

  test('starts at three lines and grows with every new line without a limit', async ({ page }) => {
    const textarea = section(page).getByRole('textbox', { name: 'Notes', exact: true })
    const empty = await metricsOf(textarea)
    expect(Math.abs(empty.height - empty.padding - MIN_LINES * empty.leading)).toBeLessThanOrEqual(TOLERANCE)
    await typeLines(page, textarea, TYPED_LINES)
    const full = await metricsOf(textarea)
    expect(Math.abs(full.height - full.padding - (TYPED_LINES + 1) * full.leading)).toBeLessThanOrEqual(TOLERANCE)
    expect(full.scroll).toBeLessThanOrEqual(full.client)
  })

  test('grows up to maxRows lines and then scrolls', async ({ page }) => {
    const textarea = section(page).getByRole('textbox', { name: 'Summary', exact: true })
    await typeLines(page, textarea, TYPED_LINES)
    const full = await metricsOf(textarea)
    expect(Math.abs(full.height - full.padding - MAX_ROWS * full.leading)).toBeLessThanOrEqual(TOLERANCE)
    expect(full.scroll).toBeGreaterThan(full.client)
  })

  test('keeps the width of the field while a long line is typed', async ({ page }) => {
    const textarea = section(page).getByRole('textbox', { name: 'Notes', exact: true })
    const before = await box(hostOf(textarea))
    await textarea.click()
    await page.keyboard.type('A long line that is much longer than the field is wide, so it has to wrap inside the field.')
    const after = await box(hostOf(textarea))
    expect(Math.abs(after.width - before.width)).toBeLessThanOrEqual(TOLERANCE)
    expect(after.height).toBeGreaterThan(before.height - TOLERANCE)
  })

  test('takes the label of its field and the focus from a click on that label', async ({ page }) => {
    const textarea = section(page).getByRole('textbox', { name: 'Translator notes', exact: true })
    await expect(textarea).toHaveAccessibleDescription('Sent with every page of the chapter.')
    await section(page).getByText('Translator notes', { exact: true }).click()
    await expect(textarea).toBeFocused()
  })

  test('shows the focus ring after a click with the mouse', async ({ page }) => {
    const textarea = section(page).getByRole('textbox', { name: 'Notes', exact: true })
    await textarea.click()
    const outline = await hostOf(textarea).evaluate((element) => ({ style: getComputedStyle(element).outlineStyle, width: Number.parseFloat(getComputedStyle(element).outlineWidth) }))
    expect(outline.style).toBe('solid')
    expect(outline.width).toBeGreaterThan(0)
  })

  test('is disabled and dimmed by a disabled field and does not resize by hand', async ({ page }) => {
    const textarea = section(page).getByRole('textbox', { name: 'Locked notes', exact: true })
    await expect(textarea).toBeDisabled()
    expect(Number.parseFloat(await hostOf(textarea).evaluate((element) => getComputedStyle(element).opacity))).toBeLessThan(1)
    expect(await textarea.evaluate((element) => getComputedStyle(element).resize)).toBe('none')
  })

  test('builds a textarea of two nodes', async ({ page }) => {
    const nodes = await hostOf(section(page).getByRole('textbox', { name: 'Notes', exact: true })).evaluate((element) => element.querySelectorAll('*').length + 1)
    expect(nodes).toBe(TEXTAREA_NODES)
  })
})

test.describe('on the edges screen', () => {
  test.beforeEach(async ({ page }) => {
    await visit(page, EDGES)
  })

  test('pulls the bottom edge under the pointer by the handle, stops at three lines and at maxRows, and gives the height back to the text on a double click', async ({ page }) => {
    const textarea = narrowEdge(page, 'Three to five lines')
    const handle = hostOf(textarea).getByRole('separator')
    await handle.scrollIntoViewIfNeeded()
    const { height: before, leading } = await metricsOf(textarea)
    const heightOf = async (): Promise<number> => (await metricsOf(textarea)).height
    const grip = await box(handle)
    const [x, y] = [grip.x + grip.width / 2, grip.y + grip.height / 2]
    expect(Math.abs(before - MOST_LINES * leading)).toBeLessThanOrEqual(TOLERANCE)
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x, y - PULL, { steps: 4 })
    expect(Math.abs((await heightOf()) - before + PULL)).toBeLessThanOrEqual(TOLERANCE)
    await page.mouse.move(x, y - FAR, { steps: 4 })
    expect(Math.abs((await heightOf()) - LEAST_LINES * leading)).toBeLessThanOrEqual(TOLERANCE)
    await expect(handle).toHaveAttribute('aria-valuenow', String(LEAST_LINES))
    await page.mouse.move(x, y + FAR, { steps: 4 })
    expect(Math.abs((await heightOf()) - MOST_LINES * leading)).toBeLessThanOrEqual(TOLERANCE)
    await page.mouse.move(x, y - PULL, { steps: 4 })
    await page.mouse.up()
    expect(Math.abs((await heightOf()) - before + PULL)).toBeLessThanOrEqual(TOLERANCE)
    await handle.dblclick()
    expect(Math.abs((await heightOf()) - before)).toBeLessThanOrEqual(TOLERANCE)
  })

  test('steps the height by whole lines with the arrows on the handle and jumps to its limits with Home and End', async ({ page }) => {
    const textarea = narrowEdge(page, 'Three to five lines')
    const handle = hostOf(textarea).getByRole('separator')
    const { leading } = await metricsOf(textarea)
    await handle.focus()
    for (const [key, lines] of [
      ['ArrowUp', MOST_LINES - 1],
      ['Home', LEAST_LINES],
      ['ArrowDown', LEAST_LINES + 1],
      ['End', MOST_LINES],
    ] as const) {
      await page.keyboard.press(key)
      expect(Math.abs((await metricsOf(textarea)).height - lines * leading), key).toBeLessThanOrEqual(TOLERANCE)
      await expect(handle, key).toHaveAttribute('aria-valuenow', String(lines))
    }
  })

  test('counts the letters against the limit, warns next to it, and past it marks the field invalid without cutting the text', async ({ page }) => {
    const textarea = narrowEdge(page, 'Extra large')
    const count = countOf(textarea)
    const text = await textarea.inputValue()
    await expect(count).toHaveText(`${text.length} / ${text.length}`)
    await expect(count).toHaveAttribute('data-tone', 'warning')
    await expect(textarea).not.toHaveAttribute('aria-invalid')
    await textarea.focus()
    await page.keyboard.press('Control+End')
    await page.keyboard.type('!')
    await expect(textarea).toHaveValue(`${text}!`)
    await expect(count).toHaveText(`${text.length + 1} / ${text.length}`)
    await expect(count).toHaveAttribute('data-variant', 'error')
    await expect(textarea).toHaveAttribute('aria-invalid', 'true')
    await expect(textarea).toHaveAccessibleDescription(`${text.length + 1} / ${text.length}`)
  })
})
