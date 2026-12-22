import { expect, test, type Locator, type Page } from '@playwright/test'
import { contrast, edgeContext, hover, MIN_CONTRAST, srgbOf, visit } from './helpers'

const PAGE = '/lab/components'
const EDGES = '/lab/edges'
const KEYS = ['Ctrl', 'Shift', 'S']
const TOLERANCE = 0.5
const TOUCH_TARGET = 24
const XS_HEIGHT = 16
const CLIP_ROOM = 1

function section(page: Page): Locator {
  return page.getByRole('region', { name: 'Kbd', exact: true })
}

function keycaps(scope: Locator): Locator {
  return scope.locator('kbd[data-recipe="control"]')
}

test.describe('on the components page', () => {
  test.beforeEach(async ({ page }) => {
    await visit(page, PAGE)
  })

  test('writes one key and a whole combination on one keycap each, with the same height and radius', async ({ page }) => {
    const [key, combination] = await Promise.all(
      ['Press', 'Save as'].map((text) =>
        section(page)
          .getByText(text)
          .locator(':scope > kbd')
          .evaluate((element) => ({
            text: element.textContent,
            look: { recipe: element.dataset.recipe, variant: element.dataset.variant, size: element.dataset.size, keys: element.querySelectorAll('kbd').length },
            shape: { height: getComputedStyle(element).height, radius: getComputedStyle(element).borderRadius },
          })),
      ),
    )
    expect([key?.text, combination?.text]).toEqual(['K', KEYS.join('+')])
    expect(key?.look).toEqual({ recipe: 'control', variant: 'raised', size: 'xs', keys: 0 })
    expect(combination?.look).toEqual(key?.look)
    expect(combination?.shape).toEqual(key?.shape)
  })

  test('keeps the same gap on both sides of every plus in a combination', async ({ page }) => {
    const { gaps, gap } = await section(page).getByText('Save as').locator('[data-slot="label"]').evaluate((label) => {
      const parts = [...label.childNodes].map((node) => {
        const range = document.createRange()
        range.selectNodeContents(node)
        return range.getBoundingClientRect()
      })
      const sign = label.querySelector('[data-slot="sign"]')
      return { gaps: parts.slice(1).map((part, index) => part.left - (parts[index]?.right ?? 0)), gap: sign ? Number.parseFloat(getComputedStyle(sign).marginInlineStart) : 0 }
    })
    expect(gap).toBeGreaterThan(0)
    expect(gaps).toHaveLength(2 * (KEYS.length - 1))
    for (const space of gaps) expect(Math.abs(space - gap)).toBeLessThanOrEqual(TOLERANCE)
  })

  test('writes the keycap in the mono font with tabular figures and makes one letter a square', async ({ page }) => {
    const single = section(page).getByText('Press').locator('kbd')
    const look = await single.evaluate((element) => {
      const probe = document.createElement('span')
      probe.style.fontFamily = 'var(--ts-type-family-mono)'
      document.body.append(probe)
      const mono = getComputedStyle(probe).fontFamily
      probe.remove()
      const rect = element.getBoundingClientRect()
      return { font: getComputedStyle(element).fontFamily, mono, figures: getComputedStyle(element).fontVariantNumeric, width: rect.width, height: rect.height }
    })
    expect(look.font).toBe(look.mono)
    expect(look.figures).toBe('tabular-nums')
    expect(Math.abs(look.width - look.height)).toBeLessThanOrEqual(TOLERANCE)
  })

  test('stays static: no hover step, the default cursor and no Tab stop', async ({ page }) => {
    const single = section(page).getByText('Press').locator('kbd')
    const before = await single.evaluate((element) => getComputedStyle(element, '::before').backgroundColor)
    await hover(page, single)
    expect(await single.evaluate((element) => ({ background: getComputedStyle(element, '::before').backgroundColor, cursor: getComputedStyle(element).cursor, tab: element.tabIndex }))).toEqual({
      background: before,
      cursor: 'default',
      tab: -1,
    })
  })
})

test('draws one keycap per key in the apart and plus variants, the same gap apart, with the plus outside the keycaps', async ({ page }) => {
  await visit(page, EDGES)
  const groups = page.locator('[data-edge-component="kbd"]').getByTestId('full').locator('kbd:has(> kbd)')
  const [apart, plus] = await groups.evaluateAll((elements) =>
    elements.map((element) => {
      const caps = [...element.children].map((cap) => cap.getBoundingClientRect())
      return {
        text: element.textContent,
        gap: Number.parseFloat(getComputedStyle(element).columnGap),
        gaps: caps.slice(1).map((cap, index) => cap.left - (caps[index]?.right ?? 0)),
      }
    }),
  )
  if (!apart || !plus) throw new Error('no groups of keycaps')
  expect([apart.text, plus.text]).toEqual(['Ctrl Alt Shift PageDown', 'Ctrl+Alt+Shift+PageDown'])
  expect([apart.gaps.length, plus.gaps.length]).toEqual([3, 3])
  for (const gap of apart.gaps) expect(Math.abs(gap - apart.gap)).toBeLessThanOrEqual(TOLERANCE)
  for (const gap of plus.gaps) expect(gap).toBeGreaterThan(plus.gap + plus.gap)
})

for (const mode of ['light', 'dark'] as const) {
  test.describe(`in the ${mode} mode`, () => {
    test.use({ colorScheme: mode })

    test('fills the keycap in a tooltip with its own background, readable with its plus and whole at the end of the text, before the soft edge', async ({ page }) => {
      await visit(page, PAGE)
      await expect(page.locator('html')).toHaveAttribute('data-mode', mode)
      await section(page).getByRole('button', { name: 'Save', exact: true }).hover()
      const tooltip = page.locator('[data-variant="tooltip"][data-open]')
      await expect(tooltip).toHaveText('Save Ctrl+S')
      const cap = keycaps(tooltip)
      await expect(cap).toHaveCount(1)
      const look = await cap.evaluate((element) => {
        const sign = element.querySelector('[data-slot="sign"]')
        const clip = element.closest('[data-slot="clip"]')
        return {
          background: getComputedStyle(element, '::before').backgroundColor,
          inks: [element, sign].map((part) => (part ? getComputedStyle(part).color : '')),
          room: clip ? clip.getBoundingClientRect().right - Number.parseFloat(getComputedStyle(clip).paddingRight) - element.getBoundingClientRect().right : Number.NaN,
        }
      })
      const [background, chip, ...inks] = await Promise.all([look.background, 'var(--ts-color-chip)', ...look.inks].map((color) => srgbOf(page, color)))
      expect(background).toBe(chip)
      expect(inks[0]).toBe(await srgbOf(page, 'var(--ts-color-label)'))
      for (const ink of inks) expect(contrast(ink, background ?? '')).toBeGreaterThanOrEqual(MIN_CONTRAST)
      expect(Math.abs(look.room - CLIP_ROOM)).toBeLessThanOrEqual(TOLERANCE)
    })

    test('keeps the keycap in the trail of a menu row readable on its own background', async ({ page }) => {
      await visit(page, PAGE)
      await section(page).getByRole('button', { name: 'Edit', exact: true }).click()
      const cap = keycaps(page.getByRole('menu').getByRole('menuitem', { name: /^Undo/ }).locator('[data-slot="trail"]'))
      await expect(cap).toHaveCount(1)
      const { background, inks } = await cap.evaluate((element) => ({
        background: getComputedStyle(element, '::before').backgroundColor,
        inks: [element, ...element.querySelectorAll('[data-slot="sign"]')].map((part) => getComputedStyle(part).color),
      }))
      expect(inks).toHaveLength(2)
      for (const ink of inks) expect(contrast(await srgbOf(page, ink), await srgbOf(page, background))).toBeGreaterThanOrEqual(MIN_CONTRAST)
    })
  })
}

test.describe('with a touch screen', () => {
  test.use(edgeContext({ media: 'touch' }))

  test('keeps a keycap at the height of its step while the button beside it grows to 24 px', async ({ page }) => {
    await visit(page, EDGES)
    const edge = page.locator('[data-edge-component="kbd"]').getByTestId('full')
    const [keycap, button] = await Promise.all([keycaps(edge).first().boundingBox(), edge.getByRole('button', { name: 'Find', exact: true }).boundingBox()])
    expect(Math.abs((keycap?.height ?? 0) - XS_HEIGHT)).toBeLessThanOrEqual(TOLERANCE)
    expect(button?.height ?? 0).toBeGreaterThanOrEqual(TOUCH_TARGET - TOLERANCE)
  })
})
