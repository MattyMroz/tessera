import { expect, test, type Locator, type Page } from '@playwright/test'
import { box, choose, clearRecorded, hover, pressReport, recordAnimations, recorded, row, timingReport, visit, type PressGroup } from './helpers'

declare global {
  interface Window {
    pressMarks?: { readonly pressed: boolean; readonly at: number }[]
  }
}

const LAB_PAGES = ['/lab', '/lab/foundation', '/lab/components', '/lab/overlays', '/lab/edges'] as const
const FOUND_ON: Readonly<Record<PressGroup, (typeof LAB_PAGES)[number]>> = {
  scale: '/lab/components',
  anchor: '/lab/overlays',
  flat: '/lab/components',
  pill: '/lab',
  field: '/lab/components',
  handle: '/lab/edges',
  still: '/lab/foundation',
  shared: '/lab/edges',
  owner: '/lab/foundation',
  area: '/lab/edges',
  toast: '/lab/edges',
  link: '/lab/edges',
  lab: '/lab',
}
const TIMED_ON = {
  '/lab/components': ['plate exit', 'plate entry', 'plate flat', 'pill exit', 'pill entry', 'pill choice', 'spinner'],
  '/lab/foundation': ['row'],
} as const
const PAGE = '/lab/components'
const EDGES = '/lab/edges'
const HELD = 300
const OUTSIDE = 40
const MOVE_STEPS = 4
const EDGE_INSET = 1
const JIGGLE = 0.4
const JIGGLES = 12
const JIGGLE_PAUSE = 40
const HOLD_TOLERANCE = 20

function solid(page: Page): Locator {
  return page.getByRole('region', { name: 'Button', exact: true }).getByRole('button', { name: 'solid', exact: true })
}

async function watchMarks(target: Locator): Promise<void> {
  await target.evaluate((element) => {
    window.pressMarks = []
    new MutationObserver(() => window.pressMarks?.push({ pressed: element.hasAttribute('data-pressing'), at: performance.now() })).observe(element, {
      attributes: true,
      attributeFilter: ['data-pressing'],
    })
  })
}

function marks(page: Page): Promise<{ readonly pressed: boolean; readonly at: number }[]> {
  return page.evaluate(() => window.pressMarks ?? [])
}

function pressHold(target: Locator): Promise<number> {
  return target.evaluate((element) => {
    const value = getComputedStyle(element).getPropertyValue('--ts-motion-press-hold').trim()
    return value.endsWith('ms') ? Number.parseFloat(value) : Number.parseFloat(value) * 1000
  })
}

test.describe('the press mechanism', () => {
  test.beforeEach(async ({ page }) => {
    await visit(page, PAGE)
  })

  test('holds a press of Space until the key goes up', async ({ page }) => {
    const button = solid(page)
    await button.focus()
    await page.keyboard.down('Space')
    await expect(button).toHaveAttribute('data-pressing', '')
    await page.waitForTimeout(HELD)
    await expect(button).toHaveAttribute('data-pressing', '')
    await page.keyboard.up('Space')
    await expect(button).not.toHaveAttribute('data-pressing')
  })

  test('flashes a press of Enter for the press hold of the engine', async ({ page }) => {
    const button = solid(page)
    await button.focus()
    await watchMarks(button)
    await page.keyboard.press('Enter')
    await expect.poll(async () => (await marks(page)).length).toBe(2)
    const [down, up] = await marks(page)
    expect([down?.pressed, up?.pressed]).toEqual([true, false])
    expect((up?.at ?? 0) - (down?.at ?? 0)).toBeGreaterThanOrEqual((await pressHold(button)) - HOLD_TOLERANCE)
  })

  test('lifts a press when the pointer leaves the control and presses again when it comes back', async ({ page }) => {
    const button = solid(page)
    const target = await box(button)
    const middle = { x: target.x + target.width / 2, y: target.y + target.height / 2 }
    await page.mouse.move(middle.x, middle.y)
    await page.mouse.down()
    await expect(button).toHaveAttribute('data-pressing', '')
    await page.mouse.move(target.x + target.width + OUTSIDE, middle.y, { steps: MOVE_STEPS })
    await expect(button).not.toHaveAttribute('data-pressing')
    await page.mouse.move(middle.x, middle.y, { steps: MOVE_STEPS })
    await expect(button).toHaveAttribute('data-pressing', '')
    await page.mouse.up()
    await expect(button).not.toHaveAttribute('data-pressing')
  })

  test('keeps a press held one pixel inside the edge of the control while the pointer jiggles, although the pressed control shrinks', async ({ page }) => {
    const button = solid(page)
    const target = await box(button)
    const edge = { x: target.x + EDGE_INSET, y: target.y + target.height / 2 }
    await page.mouse.move(edge.x, edge.y)
    await page.mouse.down()
    await expect(button).toHaveAttribute('data-pressing', '')
    await watchMarks(button)
    for (let step = 0; step < JIGGLES; step++) {
      await page.mouse.move(edge.x + (step % 2) * JIGGLE, edge.y)
      await page.waitForTimeout(JIGGLE_PAUSE)
    }
    expect(await marks(page)).toEqual([])
    await page.mouse.up()
    await expect(button).not.toHaveAttribute('data-pressing')
  })

  test('never presses a disabled, an aria-disabled or a busy control, by pointer or by key', async ({ page }) => {
    const blocked = [
      page.getByRole('radiogroup', { name: 'With a disabled option', exact: true }).getByRole('radio', { name: 'Week' }),
      page.getByRole('form', { name: 'Blocked activation', exact: true }).getByRole('button', { name: 'Disabled submit', exact: true }),
      page.getByRole('form', { name: 'Blocked activation', exact: true }).getByRole('button', { name: 'Busy submit', exact: true }),
    ]
    for (const control of blocked) {
      await control.scrollIntoViewIfNeeded()
      await watchMarks(control)
      const target = await box(control)
      await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2)
      await page.mouse.down()
      await page.mouse.up()
      await control.evaluate((element) => {
        if (element instanceof HTMLElement) element.focus()
      })
      await page.keyboard.press('Space')
      await page.keyboard.press('Enter')
      expect(await marks(page)).toEqual([])
    }
  })
})

type SharedPress = { readonly name: string; readonly target: (page: Page) => Locator; readonly scaled: string }

const SHARED_PRESSES: readonly SharedPress[] = [
  {
    name: 'the tile of an item',
    target: (page) => region(page, 'Item').getByTestId('full').locator("[data-variant='tile'] [data-slot='target']").first(),
    scaled: 'xpath=ancestor::*[@data-recipe="item"][1]',
  },
  {
    name: 'a choice card',
    target: (page) => region(page, 'Choice card').getByTestId('full').getByRole('radiogroup', { name: 'Cut cards', exact: true }).getByText('A', { exact: true }),
    scaled: 'xpath=ancestor::label',
  },
  {
    name: 'the bars of a level',
    target: (page) =>
      region(page, 'Meter')
        .getByTestId('full')
        .locator("[data-variant='level']", { has: page.getByRole('slider', { name: 'Full level', exact: true }) })
        .getByRole('button', { name: 'Less', exact: true }),
    scaled: 'xpath=../*[@role="slider"]',
  },
]

for (const { name, target, scaled } of SHARED_PRESSES) {
  test(`scales ${name} by the press of the engine while the pointer holds its target and gives the size back after`, async ({ page }) => {
    await visit(page, EDGES)
    const held = target(page)
    await held.scrollIntoViewIfNeeded()
    const host = held.locator(scaled)
    const scaleOf = (): Promise<string> => host.evaluate((element) => getComputedStyle(element).scale)
    const [rest, pressed] = await host.evaluate((element) =>
      ['rest', 'scale'].map((step) => {
        const probe = document.createElement('div')
        probe.style.scale = getComputedStyle(element).getPropertyValue(`--ts-motion-press-${step}`)
        document.body.append(probe)
        const scale = getComputedStyle(probe).scale
        probe.remove()
        return scale
      }),
    )
    const { x, y, width, height } = await box(held)
    expect(await scaleOf()).toBe(rest)
    await page.mouse.move(x + width / 2, y + height / 2)
    await page.mouse.down()
    await expect.poll(scaleOf).toBe(pressed)
    await page.mouse.up()
    await expect.poll(scaleOf).toBe(rest)
  })
}

const OVERLAYS = '/lab/overlays'
const SETTLE = 600
const ENGINE_TIMES = [
  'duration-hover-out',
  'duration-follow',
  'duration-choice',
  'duration-scene',
  'duration-press-in',
  'duration-press-out',
  'duration-lead',
  'duration-trail',
  'duration-climb',
  'duration-follow-lead',
  'duration-follow-trail',
  'duration-follow-climb',
] as const
const MOTION_MODES = [
  { name: 'ordinary motion', times: [150, 100, 220, 250, 50, 224, 200, 420, 320, 120, 260, 280], prepare: async (): Promise<void> => undefined },
  {
    name: 'system reduced motion',
    times: [150, 0, 0, 250, 0, 0, 0, 0, 0, 0, 0, 0],
    prepare: (page: Page): Promise<void> => page.emulateMedia({ reducedMotion: 'reduce' }),
  },
  { name: 'motion off', times: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], prepare: (page: Page): Promise<void> => choose(page, 'motion', 'off') },
] as const

function region(page: Page, name: string): Locator {
  return page.getByRole('region', { name, exact: true })
}

type VerticalGroup = {
  readonly name: string
  readonly path: string
  readonly open?: (page: Page) => Promise<unknown>
  readonly group: (page: Page) => Locator
  readonly item: string
  readonly choice?: true
}

const VERTICAL_GROUPS: readonly VerticalGroup[] = [
  { name: 'nav', path: EDGES, group: (page) => region(page, 'Nav').getByTestId('full').getByRole('navigation', { name: /^Many pages/ }), item: 'a[data-recipe="row"]' },
  { name: 'tree', path: EDGES, group: (page) => region(page, 'Tree').getByTestId('full').getByRole('tree', { name: 'Extra small', exact: true }), item: '[role="treeitem"]', choice: true },
  { name: 'toolbar', path: EDGES, group: (page) => region(page, 'Toolbar').getByTestId('full').getByRole('toolbar', { name: 'Down the side, raised', exact: true }), item: '[data-slot="tool"]' },
  {
    name: 'combobox',
    path: EDGES,
    open: (page) => region(page, 'Combobox').getByTestId('full').getByRole('combobox', { name: 'Nothing chosen', exact: true }).click(),
    group: (page) => page.getByRole('listbox'),
    item: '[role="option"]',
  },
  {
    name: 'menu',
    path: PAGE,
    open: (page) => region(page, 'Menu').getByRole('button', { name: 'Project', exact: true }).click(),
    group: (page) => page.getByRole('menu'),
    item: '[role="menuitem"]',
  },
  { name: 'context menu', path: PAGE, open: (page) => page.getByText('Right-click this page', { exact: true }).click({ button: 'right' }), group: (page) => page.getByRole('menu'), item: '[role="menuitem"]' },
  { name: 'select', path: PAGE, open: (page) => region(page, 'Select').getByRole('combobox').first().click(), group: (page) => page.getByRole('listbox'), item: '[role="option"]' },
]

async function pillFlights(page: Page, act: () => Promise<unknown>): Promise<Record<string, (number | null)[]>> {
  await clearRecorded(page)
  await act()
  await page.waitForTimeout(SETTLE)
  const flights: Record<string, (number | null)[]> = {}
  for (const { recipe, variant, duration } of await recorded(page)) {
    if (recipe === 'indicator' && variant !== null && duration !== null) flights[variant] = [...new Set([...(flights[variant] ?? []), duration])]
  }
  return flights
}

function popupTimings(page: Page, selector: string): Promise<{ property: string; duration: number; easing: string; engine: { scene: number; ease: string } }[]> {
  return page.evaluate((query) => {
    const probe = document.createElement('div')
    document.body.append(probe)
    const first = (list: string): string => list.split(/,(?![^(]*\))/)[0]?.trim() ?? ''
    const milliseconds = (value: string): number => (value.endsWith('ms') ? Number.parseFloat(value) : Number.parseFloat(value) * 1000)
    const found = [...document.querySelectorAll(query)].map((element) => {
      const style = getComputedStyle(element)
      probe.style.transitionTimingFunction = style.getPropertyValue('--ts-motion-ease-emphasized').trim()
      return {
        property: first(style.transitionProperty),
        duration: milliseconds(first(style.transitionDuration)),
        easing: first(style.transitionTimingFunction),
        engine: { scene: milliseconds(style.getPropertyValue('--ts-motion-duration-scene').trim()), ease: getComputedStyle(probe).transitionTimingFunction },
      }
    })
    probe.remove()
    return found
  }, selector)
}

for (const mode of MOTION_MODES) {
  test.describe(`the time and the curve of every element with ${mode.name}`, () => {
    for (const [path, categories] of Object.entries(TIMED_ON)) {
      test(`equal the engine output of the category of each element of ${path}`, async ({ page }) => {
        await visit(page, path)
        await mode.prepare(page)
        const { engine, problems, counts } = await timingReport(page)
        expect(Object.values(engine)).toEqual([...mode.times])
        expect(Object.keys(engine)).toEqual([...ENGINE_TIMES])
        expect(problems).toEqual([])
        expect(Object.keys(counts)).toEqual(expect.arrayContaining([...categories]))
      })
    }

    for (const path of LAB_PAGES) {
      test(`equal the press of the one press group of every interactive element of ${path}`, async ({ page }) => {
        await visit(page, path)
        await mode.prepare(page)
        const { problems, counts } = await pressReport(page)
        expect(problems).toEqual([])
        expect(Object.keys(counts)).toEqual(expect.arrayContaining(Object.entries(FOUND_ON).flatMap(([group, home]) => (home === path ? [group] : []))))
      })
    }

    test('equal the scene time for a dialog and its backdrop, none for a menu and a popover and the hover exit time for a tooltip', async ({ page }) => {
      await visit(page, OVERLAYS)
      await mode.prepare(page)
      await region(page, 'Card').getByRole('button', { name: 'Chapter settings' }).click()
      const dialog = page.getByRole('dialog', { name: 'Chapter settings' })
      await expect(dialog).toBeVisible()
      await page.waitForTimeout(SETTLE)
      const scene = await popupTimings(page, '[data-variant="dialog"], [data-variant="backdrop"]')
      expect(scene.length).toBeGreaterThanOrEqual(2)
      for (const seen of scene) {
        expect(seen.duration).toBe(seen.engine.scene)
        if (seen.duration > 0) expect([seen.property, seen.easing]).toEqual(['opacity', seen.engine.ease])
      }
      expect(scene[0]?.engine.scene).toBe(mode.times[3])

      await dialog.getByRole('button', { name: 'Project', exact: true }).click()
      await expect(page.getByRole('menu')).toBeVisible()
      await page.waitForTimeout(SETTLE)
      expect((await popupTimings(page, '[role="menu"]')).map((seen) => seen.duration)).toEqual([0])
      await page.keyboard.press('Escape')
      await expect(page.getByRole('menu')).toHaveCount(0)

      await dialog.getByRole('button', { name: 'Style', exact: true }).click()
      const popover = page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Bubble style' }) })
      await expect(popover).toBeVisible()
      await page.waitForTimeout(SETTLE)
      expect((await popupTimings(page, '[data-variant="popover"]')).map((seen) => seen.duration)).toEqual([0])
      await page.keyboard.press('Escape')
      await expect(popover).toHaveCount(0)
      await page.keyboard.press('Escape')
      await expect(dialog).toHaveCount(0)

      await region(page, 'Island').getByRole('button', { name: 'Select', exact: true }).hover()
      await expect(page.locator('[data-variant="tooltip"]')).toBeVisible()
      await page.waitForTimeout(SETTLE)
      const tooltip = await popupTimings(page, '[data-variant="tooltip"]')
      expect(tooltip.map((seen) => [seen.property, seen.duration])).toEqual([['opacity', mode.times[0]]])
    })

    for (const { name, path, open, group, item, choice } of VERTICAL_GROUPS) {
      test(`fly the pill of a vertical ${name} for the climbing time of a hover${choice ? ' and of a choice' : ''}`, async ({ page }) => {
        const climb = mode.times[8]
        const followClimb = mode.times[11]
        await page.addInitScript(recordAnimations)
        await visit(page, path)
        await mode.prepare(page)
        if (open) await open(page)
        const items = group(page).locator(item)
        await items.nth(0).hover()
        await page.waitForTimeout(SETTLE)
        expect(await pillFlights(page, () => items.nth(1).hover())).toEqual(followClimb === 0 ? {} : { hover: [followClimb] })
        if (choice) expect((await pillFlights(page, () => items.nth(1).click())).active ?? []).toEqual(climb === 0 ? [] : [climb])
      })
    }

    test('fly the hover pill for the trailing time of a hover, the chosen pill for the trailing time of a choice and the capsule of a bar for the climbing time of a choice, with the hover exit time for its text', async ({ page }) => {
      await page.addInitScript(recordAnimations)
      await visit(page, '/lab/components')
      await mode.prepare(page)
      const range = page.getByRole('radiogroup', { name: 'Range (md)', exact: true })
      await range.getByRole('radio', { name: 'Week' }).click()
      await page.waitForTimeout(SETTLE)
      await clearRecorded(page)
      await range.getByRole('radio', { name: 'Day' }).hover()
      await range.getByRole('radio', { name: 'Month' }).hover()
      await range.getByRole('radio', { name: 'Month' }).click()
      await page.waitForTimeout(SETTLE)
      const pills = (await recorded(page)).filter((animation) => animation.recipe === 'indicator' && animation.duration !== null)
      const [hoverOut = 0, follow = 0, , , pressIn = 0, , , trail = 0, climb = 0, , followTrail = 0] = mode.times
      if (follow === 0) {
        expect(pills).toEqual([])
      } else {
        const flown = (variant: string): [number | null, string | null][] =>
          pills.filter((animation) => animation.variant === variant).map(({ duration, easing }) => [duration, easing])
        expect(new Map(flown('hover'))).toEqual(new Map([[followTrail, 'linear']]))
        expect(new Map(flown('raised'))).toEqual(new Map([[trail, 'linear']]))
      }

      await visit(page, OVERLAYS)
      await mode.prepare(page)
      const island = region(page, 'Island')
      await island.getByRole('button', { name: 'Select', exact: true }).hover()
      await expect(page.locator('[data-variant="tooltip"]')).toHaveText('Select')
      await page.waitForTimeout(SETTLE)
      await clearRecorded(page)
      await island.getByRole('button', { name: 'Pan', exact: true }).hover()
      await expect(page.locator('[data-variant="tooltip"]')).toHaveText('Pan')
      await page.waitForTimeout(SETTLE)
      const tooltips = (await recorded(page)).filter((animation) => animation.tooltip)
      const flown = new Set(tooltips.flatMap((animation) => animation.properties))
      if (follow === 0) {
        expect(flown).toEqual(new Set(hoverOut === 0 ? [] : ['opacity']))
      } else {
        expect(flown).toEqual(new Set(['translate', 'width', 'opacity']))
        const flights = tooltips.filter((animation) => animation.duration !== null)
        expect(new Set(flights.flatMap((animation) => animation.properties))).toEqual(new Set(['translate', 'width']))
        expect(new Map(flights.map(({ duration, easing }) => [duration, easing]))).toEqual(new Map([[climb, 'linear']]))
        const timings = await page.locator('[data-variant="tooltip"]').evaluate((popup) => {
          const probe = document.createElement('div')
          document.body.append(probe)
          probe.style.transitionTimingFunction = getComputedStyle(popup).getPropertyValue('--ts-motion-ease-out').trim()
          const ease = getComputedStyle(probe).transitionTimingFunction
          probe.remove()
          const split = (list: string): string[] => list.split(/,(?![^(]*\))/).map((item) => item.trim())
          const milliseconds = (value: string | undefined): number => Number.parseFloat(value ?? '') * (value?.endsWith('ms') ? 1 : 1000)
          const rows = (target: Element): [string, number, number, string][] => {
            const style = getComputedStyle(target)
            const [names, durations, delays, curves] = [split(style.transitionProperty), split(style.transitionDuration), split(style.transitionDelay), split(style.transitionTimingFunction)]
            return names.map((name, index): [string, number, number, string] => [name, milliseconds(durations[index]), milliseconds(delays[index]), curves[index] ?? ''])
          }
          return { ease, popup: rows(popup), label: rows(popup.querySelector('[data-slot="label"]') as Element) }
        })
        expect(timings.popup.find(([name]) => name === 'opacity')).toEqual(['opacity', hoverOut, 0, timings.ease])
        expect(timings.label).toEqual([['opacity', hoverOut, pressIn, timings.ease]])
      }
    })
  })
}

test.describe('the interaction of options, rows and a listbox trigger', () => {
  test('keeps the chosen option without a hover and gives an option and a menu row no press step', async ({ page }) => {
    await visit(page, '/lab/components')
    const range = page.getByRole('radiogroup', { name: 'Range (md)', exact: true })
    const pill = range.locator('[data-recipe="indicator"][data-variant="hover"]')
    const chosen = range.getByRole('radio', { checked: true })
    const other = range.getByRole('radio', { checked: false }).first()
    const plate = (target: Locator): Promise<string> => target.evaluate((element) => getComputedStyle(element, '::before').backgroundColor)
    await chosen.hover()
    await page.waitForTimeout(SETTLE)
    await expect(pill).toHaveAttribute('data-visible', 'false')
    expect(await plate(chosen)).toBe('rgba(0, 0, 0, 0)')
    await other.hover()
    await expect(pill).toHaveAttribute('data-visible', 'true')
    const hovered = await pill.locator('[data-slot="body"]').evaluate((element) => getComputedStyle(element).opacity)
    await page.mouse.down()
    await page.waitForTimeout(SETTLE)
    await expect(other).not.toHaveAttribute('data-pressing')
    expect(await plate(other)).toBe('rgba(0, 0, 0, 0)')
    expect(await pill.locator('[data-slot="body"]').evaluate((element) => getComputedStyle(element).opacity)).toBe(hovered)
    await page.mouse.up()

    await visit(page, OVERLAYS)
    await region(page, 'Island').getByRole('button', { name: 'Project', exact: true }).click()
    const menu = page.getByRole('menu')
    const open = row(menu, 'Open')
    await hover(page, open)
    const fill = (): Promise<string> => menu.locator('[data-recipe="indicator"] [data-slot="body"]').evaluate((element) => getComputedStyle(element).opacity)
    const before = await fill()
    await page.mouse.down()
    await page.waitForTimeout(SETTLE)
    await expect(open).not.toHaveAttribute('data-pressing')
    expect(await fill()).toBe(before)
    await page.mouse.up()
  })

  test('scales nothing of a listbox trigger, neither the box nor a slot nor the plate, and gives it only the colour step of a press', async ({ page }) => {
    await visit(page, '/lab/components')
    await page.evaluate(() => {
      const trigger = document.createElement('button')
      trigger.type = 'button'
      trigger.dataset.testid = 'listbox-trigger'
      trigger.dataset.recipe = 'control'
      trigger.dataset.variant = 'soft'
      trigger.setAttribute('aria-haspopup', 'listbox')
      trigger.innerHTML = '<span data-slot="label">Select</span>'
      document.querySelector('main')?.prepend(trigger)
    })
    const trigger = page.getByTestId('listbox-trigger')
    await trigger.scrollIntoViewIfNeeded()
    const report = await pressReport(page, ['flat'])
    expect(report.problems).toEqual([])
    expect(report.counts.flat ?? 0).toBeGreaterThan(0)
    const look = (): Promise<{ step: string; scales: string[]; layers: string[] }> =>
      trigger.evaluate((element) => {
        const parts = [element, element.querySelector('[data-slot="label"]')].filter((part) => part !== null)
        const styles = [...parts.map((part) => getComputedStyle(part)), getComputedStyle(element, '::before')]
        return {
          step: getComputedStyle(element).getPropertyValue('--_step').trim(),
          scales: styles.map((style) => style.scale),
          layers: styles.map((style) => style.willChange),
        }
      })
    const steps = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement)
      return { hover: style.getPropertyValue('--ts-state-hover').trim(), press: style.getPropertyValue('--ts-state-press').trim() }
    })
    const rest = await look()
    expect(rest.scales).toEqual(['none', 'none', 'none'])
    const target = await box(trigger)
    await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2)
    expect((await look()).step).toBe(steps.hover)
    await page.mouse.down()
    await expect(trigger).toHaveAttribute('data-pressing', '')
    await page.waitForTimeout(SETTLE)
    const pressed = await look()
    expect(pressed.step).toBe(steps.press)
    expect(pressed.scales).toEqual(['none', 'none', 'none'])
    expect(pressed.layers).toEqual(rest.layers)
    await page.mouse.up()
  })
})
