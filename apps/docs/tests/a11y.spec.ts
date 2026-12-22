import AxeBuilder from '@axe-core/playwright'
import { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { contrast, edgeContext, MIN_CONTRAST, srgbOf, visit } from './helpers'

const EDGES = '/lab/edges'
const SHORT_PAGES = ['/lab', '/lab/foundation', '/lab/components', '/lab/overlays'] as const
const LAB_PAGES = [...SHORT_PAGES, EDGES] as const
const PARTS = [1, 2, 3, 4, 5, 6, 7, 8] as const
const PART = 'data-axe-part'
const TALL = 4000
const OVERLAP = 100
const BLOCKING: ReadonlySet<string> = new Set(['serious', 'critical'])
const CONTRAST = 'color-contrast'
const PLATE_INSET = 3
const OUTLINE_RULES = ['heading-order', 'landmark-one-main', 'region', 'page-has-heading-one'] as const
const VIVID_ROLES: readonly string[] = ['tint', 'tint-bright', 'tint-dim', 'success', 'warning', 'danger', 'info']
const FILL_TEXT_ROLES: readonly string[] = ['on-tint', 'on-success', 'on-warning', 'on-danger', 'on-info']
const LEAST_FILL_CONTRAST = 2.2
const NEUTRAL_ROLES: readonly string[] = ['label', 'secondary-label', 'hint-label', 'tertiary-label', 'quaternary-label', 'inverse-label', 'tooltip-label']
const CODE_PAGE = '/components/code'
const CODE_SAMPLE = '// Two copies every Monday'
const CODE_KINDS = ['word', 'name', 'string', 'number', 'comment', 'sign'] as const

function vividText(page: Page, targets: readonly string[]): Promise<boolean[]> {
  return page.evaluate(
    ({ targets, vivid, neutral }) => {
      const colorOf = (role: string): string => {
        const probe = document.createElement('span')
        probe.style.color = `var(--ts-color-${role})`
        document.body.append(probe)
        const color = getComputedStyle(probe).color
        probe.remove()
        return color
      }
      const neutralColors = new Set(neutral.map(colorOf))
      const vividColors = new Set(vivid.map(colorOf).filter((color) => !neutralColors.has(color)))
      return targets.map((target) => {
        const element = target === '' ? null : document.querySelector(target)
        return element !== null && vividColors.has(getComputedStyle(element).color)
      })
    },
    { targets, vivid: VIVID_ROLES, neutral: NEUTRAL_ROLES },
  )
}

function inactiveText(page: Page, targets: readonly string[]): Promise<boolean[]> {
  return page.evaluate((found) => found.map((target) => target !== '' && document.querySelector(target)?.closest('[data-disabled]') != null), targets)
}

function namedByFullKeys(page: Page, targets: readonly string[]): Promise<boolean[]> {
  return page.evaluate(
    ({ targets, host }) => targets.map((target) => target !== '' && Boolean(document.querySelector(target)?.closest(host))),
    { targets, host: '[data-component="shortcut-field"]' },
  )
}

async function violationsOf(page: Page, axe: AxeBuilder): Promise<string[]> {
  const { violations } = await axe.analyze()
  const nodes = violations
    .filter((violation) => BLOCKING.has(violation.impact ?? ''))
    .flatMap((violation) => violation.nodes.map((node) => ({ rule: violation.id, target: node.target.join(' '), summary: node.failureSummary ?? '' })))
  const contrasts = nodes.map((node) => (node.rule === CONTRAST ? node.target : ''))
  const [vivid, inactive] = [await vividText(page, contrasts), await inactiveText(page, contrasts)]
  const fullKeys = await namedByFullKeys(page, nodes.map((node) => (node.rule === 'label-content-name-mismatch' ? node.target : '')))
  const reported = nodes.filter((_, index) => vivid[index])
  for (const node of reported) test.info().annotations.push({ type: CONTRAST, description: `${node.target}: ${node.summary}` })
  return nodes.filter((_, index) => !vivid[index] && !inactive[index] && !fullKeys[index]).map((node) => `${node.rule}: ${node.target} ${node.summary}`)
}

function splitSections(page: Page): Promise<void> {
  return page
    .locator('[data-edge-component]')
    .evaluateAll((sections, { name, count }) => sections.forEach((section, index) => section.setAttribute(name, String((index % count) + 1))), { name: PART, count: PARTS.length })
}

type LabelPlate = { readonly index: number; readonly name: string; readonly color: string; readonly plate: string; readonly vivid: boolean; readonly filled: boolean }

async function labelPlates(page: Page): Promise<LabelPlate[]> {
  await page.setViewportSize({ width: page.viewportSize()?.width ?? 0, height: TALL })
  const bottom = await page.evaluate(() => document.documentElement.scrollHeight)
  const seen = new Map<number, LabelPlate>()
  for (let top = 0; top < bottom; top += TALL - OVERLAP) {
    await page.evaluate((y) => window.scrollTo(0, y), top)
    const shot = await page.screenshot({ animations: 'disabled' })
    const labels = await page.evaluate(
      async ({ data, inset, vivid, neutral, fillText }) => {
        const image = new Image()
        image.src = `data:image/png;base64,${data}`
        await image.decode()
        const canvas = document.createElement('canvas')
        canvas.width = image.width
        canvas.height = image.height
        const context = canvas.getContext('2d')
        if (!context) throw new Error('no canvas')
        context.drawImage(image, 0, 0)
        const scale = image.width / innerWidth
        const colorOf = (role: string): string => {
          const probe = document.createElement('span')
          probe.style.color = `var(--ts-color-${role})`
          document.body.append(probe)
          const color = getComputedStyle(probe).color
          probe.remove()
          return color
        }
        const neutralColors = new Set(neutral.map(colorOf))
        const vividColors = new Set(vivid.map(colorOf).filter((color) => !neutralColors.has(color)))
        const fillColors = new Set(fillText.map(colorOf))
        const windows = new Map<Element, DOMRect | null>()
        const windowOf = (element: Element): DOMRect | null => {
          const known = windows.get(element)
          if (known !== undefined) return known
          const clip = getComputedStyle(element).overflowX === 'visible' ? null : element.getBoundingClientRect()
          windows.set(element, clip)
          return clip
        }
        const shows = (element: Element, x: number, y: number): boolean => {
          for (let node = element.parentElement; node; node = node.parentElement) {
            const clip = windowOf(node)
            if (clip && (x < clip.left || x >= clip.right || y < clip.top || y >= clip.bottom)) return false
          }
          return x >= 0 && x < innerWidth && y >= 0 && y < innerHeight
        }
        return [...document.querySelectorAll('[data-recipe="control"] > [data-slot="label"]')].flatMap((label, index) => {
          const control = label.parentElement
          if (!control) return []
          const [rect, text] = [control.getBoundingClientRect(), label.getBoundingClientRect()]
          const beside = { x: rect.left + inset, y: rect.top + rect.height / 2 }
          const { x, y } = text.left > beside.x + 1 ? beside : { x: text.left + text.width / 2, y: rect.top + inset }
          if (rect.width === 0 || !shows(control, x, y)) return []
          if (control.closest(':disabled, [aria-disabled="true"], [data-disabled], [aria-hidden="true"]')) return []
          if (!label.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return []
          const [red = 0, green = 0, blue = 0] = context.getImageData(Math.floor(x * scale), Math.floor(y * scale), 1, 1).data
          const color = getComputedStyle(label).color
          const filled = control.matches('[data-variant="solid"]') && fillColors.has(color)
          return [{ index, name: `${control.tagName} "${label.textContent?.slice(0, 24)}"`, color, plate: `rgb(${red}, ${green}, ${blue})`, vivid: vividColors.has(color), filled }]
        })
      },
      { data: shot.toString('base64'), inset: PLATE_INSET, vivid: VIVID_ROLES, neutral: NEUTRAL_ROLES, fillText: FILL_TEXT_ROLES },
    )
    for (const label of labels) seen.set(label.index, label)
  }
  return [...seen.values()]
}

for (const path of LAB_PAGES) {
  test(`outlines ${path} with one h1, headings without a skipped level and the main and navigation landmarks`, async ({ page }) => {
    await visit(page, path)
    const outline = await page.evaluate(() => ({
      levels: [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((heading) => Number(heading.tagName.slice(1))),
      main: document.querySelectorAll('main').length,
      navigation: document.querySelectorAll('nav').length,
    }))
    expect(outline.levels.filter((level) => level === 1)).toHaveLength(1)
    expect(outline.levels[0]).toBe(1)
    expect(outline.levels.flatMap((level, index) => (index > 0 && level > (outline.levels[index - 1] ?? 0) + 1 ? [`h${outline.levels[index - 1]} → h${level}`] : []))).toEqual([])
    expect(outline.main).toBe(1)
    expect(outline.navigation).toBeGreaterThan(0)
    const { violations } = await new AxeBuilder({ page }).withRules([...OUTLINE_RULES]).analyze()
    expect(violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`)).toEqual([])
  })
}

test('renders every component as its element and role', async ({ page }) => {
  await visit(page, '/lab/components')
  const region = (name: string): Locator => page.getByRole('region', { name, exact: true })
  const tags = (scope: Locator, selector: string): Promise<string[]> => scope.locator(selector).evaluateAll((elements) => elements.map((element) => element.tagName.toLowerCase()))
  const roles = (scope: Locator, selector: string): Promise<(string | null)[]> => scope.locator(selector).evaluateAll((elements) => elements.map((element) => element.getAttribute('role')))
  const only = (found: readonly (string | null)[], allowed: readonly string[], name: string): void => {
    expect(found.length, name).toBeGreaterThan(0)
    expect(found.filter((value) => value === null || !allowed.includes(value)), name).toEqual([])
  }
  const main = page.locator('main')
  only(await tags(region('Button'), '[data-recipe="control"][data-focus]:not([data-variant="field"])'), ['button', 'a'], 'Button')
  expect(await region('Button').locator('a[data-recipe="control"]:not([href])').count(), 'Button link without href').toBe(0)
  only(await tags(main, '[data-component="field"] > [data-slot="label"]'), ['label'], 'FieldLabel')
  only(await tags(main, '[data-component="field"] > [data-slot="description"]'), ['p'], 'FieldDescription')
  only(await roles(main, '[data-component="button-group"]'), ['group'], 'ButtonGroup')
  only(await roles(main, '[data-component="toggle-group"]'), ['radiogroup'], 'ToggleGroup')
  only(await tags(main, '[data-component="toggle-group"] > [data-recipe="control"]'), ['button'], 'ToggleGroupItem')
  only(await roles(main, '[data-component="toggle-group"] > [data-recipe="control"]'), ['radio'], 'ToggleGroupItem role')
  only(await roles(region('Alert'), '[data-component="alert"]'), ['alert', 'status', 'note'], 'Alert')
  expect(await region('Alert').getByRole('note').count(), 'Alert with the role of its prop').toBeGreaterThan(0)
  only(await tags(region('Badge'), '[data-recipe="control"]:not([data-focus])'), ['span'], 'Badge')
  only(await tags(region('Kbd'), 'kbd[data-recipe="control"]'), ['kbd'], 'Kbd')
  only(await tags(main, '[data-component="field"] input[data-slot="input"]'), ['input'], 'Input')
  only(await tags(main, 'textarea[data-slot="input"]'), ['textarea'], 'Textarea')
  only(await roles(region('Checkbox'), '[data-slot="box"]'), ['checkbox'], 'Checkbox')
  only(await tags(region('Checkbox'), '[data-component="checkbox"][data-slot="choice"]:has(> [data-variant="label"])'), ['label'], 'Checkbox label')
  only(await roles(region('Switch'), '[data-slot="track"]'), ['switch'], 'Switch')
  const slides = await region('Slider').locator('[data-component="slider"]').evaluateAll((sliders) => sliders.map((slider) => slider.querySelectorAll('[role="slider"]').length))
  expect(slides.length, 'Slider').toBeGreaterThan(0)
  expect(slides.filter((count) => count < 1 || count > 2), 'Slider with one grip or two').toEqual([])
  only(await roles(region('Radio'), '[data-component="radio"]:not([data-slot])'), ['radiogroup'], 'RadioGroup')
  only(await roles(region('Radio'), '[data-slot="box"]'), ['radio'], 'Radio')
  for (const [trigger, role] of [
    ['Rename chapter', 'dialog'],
    ['Details', 'dialog'],
    ['Discard', 'alertdialog'],
  ] as const) {
    await page.getByRole('button', { name: trigger, exact: true }).click()
    const popup = page.getByRole(role)
    await expect(popup).toBeVisible()
    const title = await popup.evaluate((element) => {
      const id = element.getAttribute('aria-labelledby')
      const named = id ? document.getElementById(id) : null
      return { tag: named?.tagName.toLowerCase() ?? null, slot: named?.getAttribute('data-slot') ?? null }
    })
    expect(title, trigger).toEqual({ tag: 'h2', slot: 'title' })
    await page.keyboard.press('Escape')
    await expect(popup).toHaveCount(0)
  }
  await region('Menu').getByRole('button', { name: 'Project', exact: true }).click()
  await expect(page.getByRole('menu')).toBeVisible()
  only(await roles(page.locator('body'), '[role="menu"] > [data-recipe="row"]:not([data-variant])'), ['menuitem', 'menuitemcheckbox'], 'MenuItem')
})

for (const media of ['light', 'dark'] as const) {
  test.describe(`in ${media}`, () => {
    test.use(edgeContext({ media }))

    test('keeps every kind of colored code readable on the block in every black', async ({ page }) => {
      await visit(page, CODE_PAGE)
      const block = page.locator('pre', { hasText: CODE_SAMPLE })
      for (const neutral of THEME_CONFIG.axes.neutral) {
        await page.locator('html').evaluate((root, value) => root.setAttribute('data-neutral', value), neutral)
        const background = await srgbOf(page, await block.evaluate((element) => getComputedStyle(element).backgroundColor))
        const inks = await Promise.all(
          CODE_KINDS.map(async (kind) => srgbOf(page, await block.locator(`[data-token="${kind}"]`).first().evaluate((element) => getComputedStyle(element).color))),
        )
        for (const [index, ink] of inks.entries()) expect(contrast(ink, background), `${neutral} ${CODE_KINDS[index]}`).toBeGreaterThanOrEqual(MIN_CONTRAST)
        expect(new Set(inks).size, `${neutral}: a color for a word, a name, a string and a number, and one gray`).toBe(CODE_KINDS.length - 1)
      }
    })

    for (const path of SHORT_PAGES) {
      test(`finds no serious or critical violation on ${path}, with the contrast of accent and status text only reported and of the text of a disabled field left out`, async ({ page }) => {
        await visit(page, path)
        expect(await violationsOf(page, new AxeBuilder({ page }))).toEqual([])
      })
    }

    for (const part of PARTS) {
      test(`finds no serious or critical violation in part ${part} of ${PARTS.length} of the sections of ${EDGES}, with the contrast of accent and status text only reported and of the text of a disabled field left out`, async ({ page }) => {
        await visit(page, EDGES)
        await splitSections(page)
        expect(await violationsOf(page, new AxeBuilder({ page }).include(`[${PART}="${part}"]`))).toEqual([])
      })
    }

    test(`finds no serious or critical violation on ${EDGES} around its sections, with the contrast of accent and status text only reported and of the text of a disabled field left out`, async ({ page }) => {
      await visit(page, EDGES)
      await splitSections(page)
      expect(await violationsOf(page, new AxeBuilder({ page }).exclude(`[${PART}]`))).toEqual([])
    })

    for (const path of LAB_PAGES) {
      test(`keeps the label of every enabled control on ${path} readable on the painted plate behind it, which axe leaves unchecked, and the label on a colour fill at least at the lowest contrast the palette allows`, async ({ page }) => {
        await visit(page, path)
        const labels = await labelPlates(page)
        expect(labels.length).toBeGreaterThan(0)
        for (const label of labels.filter((found) => (found.vivid || found.filled) && contrast(found.color, found.plate) < MIN_CONTRAST))
          test.info().annotations.push({ type: CONTRAST, description: `${label.name}: ${label.color} on ${label.plate}` })
        expect(
          labels
            .filter((label) => !label.vivid && contrast(label.color, label.plate) < (label.filled ? LEAST_FILL_CONTRAST : MIN_CONTRAST))
            .map((label) => `${label.name}: ${label.color} on ${label.plate} = ${contrast(label.color, label.plate).toFixed(2)}`),
        ).toEqual([])
      })
    }
  })
}
