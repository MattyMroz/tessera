import { existsSync, readdirSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { settle, visit, visitSite } from './helpers'

const EDGES = '/lab/edges'
const SITE_PAGES = ['/', '/components', '/docs/theming', '/docs/pillars', '/review'] as const
const BUILT = resolve(import.meta.dirname, '../out/components')
const ELEMENT_PAGES = (existsSync(BUILT) ? readdirSync(BUILT) : [])
  .filter((file) => file.endsWith('.html'))
  .map((file) => `/components/${basename(file, '.html')}`)
const CLICKABLE = "a[href], button, [role='button'], [role='radio'], [role='checkbox'], [role='switch'], [role='tab'], [role='option'], [role='treeitem'], [role^='menuitem']"
const PILL_ITEM = `[data-slot='row'][data-target], ${CLICKABLE}`
const MAY_TOUCH = {
  'segments glued into one shape': "[data-surface='joined'] > *",
  'tabs on the edge of one sheet or line': "[role='tab']",
  'rows of a menu or a list, one of them lit at a time': "[role^='menuitem'], [role='option']",
  'the two halves of the stepper of a number field': "[data-component='number-field'] [data-slot='step']",
  'the dots of a carousel, whose hit areas fill the gaps between them': "[data-component='carousel'] [data-slot='dot']",
  'the two halves of a star': "[data-component='rating'] [data-slot='hit']",
} as const
const PAIRS = ['nav', 'swatch', 'toggle-group', 'toolbar', 'pagination', 'tree', 'item'] as const
const ROUNDING = 0.1

function segmentOf(page: Page): Promise<number> {
  return page.evaluate(() => Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ts-space-segment')))
}

function closeNeighbours(page: Page, least: number): Promise<{ readonly pairs: number; readonly close: readonly string[] }> {
  return page.evaluate(
    ({ clickable, touching, least }) => {
      const OVERLAP = 2
      const VISIBLE = 4
      const shown = (element: Element): boolean => {
        const { width, height } = element.getBoundingClientRect()
        return width > VISIBLE && height > VISIBLE && element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && element.closest('[aria-hidden="true"]') === null
      }
      const inSentence = (element: Element): boolean => getComputedStyle(element).display === 'inline'
      const name = (element: Element): string => `${element.localName} "${(element.getAttribute('aria-label') ?? element.textContent ?? '').trim().slice(0, 24)}"`
      const families = new Map<Element, Element[]>()
      for (const element of document.querySelectorAll(clickable)) {
        const parent = element.parentElement
        if (!parent || !shown(element) || element.matches(touching) || inSentence(element)) continue
        families.set(parent, [...(families.get(parent) ?? []), element])
      }
      let pairs = 0
      const close = new Set<string>()
      for (const [parent, items] of families) {
        for (const [index, item] of items.slice(1).entries()) {
          const before = items[index]
          if (!before) continue
          const [a, b] = [before.getBoundingClientRect(), item.getBoundingClientRect()]
          const beside = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > OVERLAP
          const above = Math.min(a.right, b.right) - Math.max(a.left, b.left) > OVERLAP
          if (!beside && !above) continue
          pairs += 1
          const gap = beside ? Math.max(b.left - a.right, a.left - b.right) : Math.max(b.top - a.bottom, a.top - b.bottom)
          const host = parent.closest('[data-component]')?.getAttribute('data-component') ?? parent.localName
          if (gap < least) close.add(`${gap.toFixed(2)} px ${beside ? 'across' : 'down'} in ${host}: ${name(before)} | ${name(item)}`)
        }
      }
      return { pairs, close: [...close] }
    },
    { clickable: CLICKABLE, touching: Object.values(MAY_TOUCH).join(', '), least },
  )
}

async function pillGaps(page: Page, scope: Locator): Promise<number[]> {
  const count = await scope.evaluate((element) => {
    const own = (root: Element): Element[] => [...root.querySelectorAll('[data-recipe="indicator"]')].filter((pill) => pill.closest('[data-component]') === root)
    const roots = [element, ...element.querySelectorAll('[data-component]')].filter((root) => own(root).length > 1)
    roots.forEach((root, index) => root.setAttribute('data-pill-root', String(index)))
    return roots.length
  })
  const gaps: number[] = []
  for (let index = 0; index < count; index += 1) {
    const root = page.locator(`[data-pill-root="${index}"]`)
    const neighbour = await root.evaluate((element, clickable) => {
      const chosen = element.querySelector('[data-recipe="indicator"][data-visible="true"]:not([data-variant="hover"])')
      if (!chosen) return null
      const plate = window.pillBox(chosen)
      const covered = (rect: DOMRect): boolean => rect.left < plate.x + plate.width / 2 && rect.right > plate.x + plate.width / 2 && rect.top < plate.y + plate.height / 2 && rect.bottom > plate.y + plate.height / 2
      const items = [...element.querySelectorAll(clickable)].filter((item) => !item.matches(':disabled, [data-disabled], [aria-disabled="true"]') && item.getBoundingClientRect().width > 0)
      const at = items.findIndex((item) => covered(item.getBoundingClientRect()))
      const outside = (item: Element): boolean => items[at]?.contains(item) === false
      const next = items.slice(at + 1).find(outside) ?? items.slice(0, Math.max(at, 0)).findLast(outside)
      if (!next) return null
      next.scrollIntoView({ block: 'center' })
      const rect = next.getBoundingClientRect()
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
    }, PILL_ITEM)
    if (!neighbour) continue
    await page.mouse.move(neighbour.x, neighbour.y)
    await settle(page)
    gaps.push(
      ...(await root.evaluate((element) => {
        const boxes = (selector: string) => [...element.querySelectorAll(selector)].map((pill) => window.pillBox(pill))
        const [hover] = boxes('[data-recipe="indicator"][data-variant="hover"][data-visible="true"]')
        if (!hover) return []
        return boxes('[data-recipe="indicator"][data-visible="true"]:not([data-variant="hover"])').map((chosen) =>
          Math.max(chosen.x - hover.x - hover.width, hover.x - chosen.x - chosen.width, chosen.y - hover.y - hover.height, hover.y - chosen.y - chosen.height),
        )
      })),
    )
  }
  return gaps
}

test('finds a built page of every element that the overview links', async ({ page }) => {
  await visitSite(page, '/components')
  const linked = await page.locator('main a[href^="/components/"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')))
  expect(ELEMENT_PAGES.length).toBeGreaterThan(0)
  expect(ELEMENT_PAGES.toSorted()).toEqual([...new Set(linked)].toSorted())
})

for (const path of [...SITE_PAGES, ...ELEMENT_PAGES]) {
  test(`keeps clickable neighbours on ${path} at least the segment gap apart, but for the named groups that share an edge`, async ({ page }) => {
    await visitSite(page, path)
    const segment = await segmentOf(page)
    expect(segment).toBeGreaterThan(0)
    const { pairs, close } = await closeNeighbours(page, segment - ROUNDING)
    expect(pairs).toBeGreaterThan(0)
    expect(close).toEqual([])
  })
}

test('keeps the hover pill and the chosen pill of the site header at least the segment gap apart', async ({ page }) => {
  await visitSite(page, '/components')
  const gaps = await pillGaps(page, page.getByRole('navigation', { name: 'Main', exact: true }))
  expect(gaps.length).toBeGreaterThan(0)
  expect(Math.min(...gaps)).toBeGreaterThanOrEqual((await segmentOf(page)) - ROUNDING)
})

for (const name of PAIRS) {
  test(`keeps the hover pill and the chosen pill of every ${name} at least the segment gap apart`, async ({ page }) => {
    await visit(page, EDGES)
    const gaps = await pillGaps(page, page.locator(`[data-edge-component="${name}"]`).getByTestId('full'))
    expect(gaps.length).toBeGreaterThan(0)
    expect(Math.min(...gaps)).toBeGreaterThanOrEqual((await segmentOf(page)) - ROUNDING)
  })
}
