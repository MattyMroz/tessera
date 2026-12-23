import type { Table } from './bench-table'
import type { Finding } from './findings'
import { settle } from './open'

export type Direction = 'ltr' | 'rtl'

type Way = { readonly key: 'ArrowRight' | 'ArrowLeft'; readonly sign: 1 | -1 }

type Sides = { readonly left: number; readonly right: number }

type Sight = {
  readonly role: string
  readonly words: string
  readonly value: string | null
  readonly x: number
  readonly width: number
  readonly popups: readonly Sides[]
  readonly hasMore: { readonly right: boolean; readonly left: boolean }
}

export const POPUPS = "[role='dialog'], [role='alertdialog'], [role='menu'], [role='listbox']"
export const GRIP = "[data-slot='grip']"
export const RIGHT: Way = { key: 'ArrowRight', sign: 1 }
export const LEFT: Way = { key: 'ArrowLeft', sign: -1 }
export const AWAY = 1

const ROLES = ['radio', 'slider', 'spinbutton', 'tab', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'treeitem', 'gridcell', 'separator']
const WALKED = ROLES.map((role) => `[role='${role}']:not([aria-disabled='true'])`).join(', ')
const ROOM_AROUND = 24

export async function markWalkers({ bench }: Table, name: string): Promise<number> {
  return bench.evaluate(
    (one, { element, walked }) => {
      const own = new Set(one.list().flatMap((seen) => (seen.element === element ? [seen.path] : [])))
      const walkers = [...document.querySelectorAll(walked)].filter((node) => node.checkVisibility() && node.hasAttribute('tabindex') && one.pathsAt(node).some((path) => own.has(path)))
      walkers.forEach((node, place) => node.setAttribute('data-walker', String(place)))
      return walkers.length
    },
    { element: name, walked: WALKED },
  )
}

export async function walkByKeys(table: Table, count: number, wanted: Direction): Promise<Finding[]> {
  const findings: Finding[] = []
  const forward = wanted === 'ltr' ? RIGHT : LEFT
  for (let place = 0; place < count; place += 1) {
    const walker = table.page.locator(`[data-walker='${place}']`)
    const values = new Set<string | null>()
    for (const way of [RIGHT, LEFT]) {
      await walker.focus()
      const [before, after] = await pressArrow(table, way)
      const where = `${way.key} on the ${before.role} "${before.words}"`
      values.add(before.value).add(after.value)
      findings.push(...judgeStep(before, after, way, forward).map((what) => ({ what, where })))
      if (after.popups.length <= before.popups.length) continue
      const [inside, closed] = await pressArrow(table, way === RIGHT ? LEFT : RIGHT)
      if (closed.popups.length >= inside.popups.length) findings.push({ what: 'the arrow back does not close a list beside its row', where })
      await closeRest(table, before.popups.length)
    }
    const isStuck = (await walker.getAttribute('role')) === 'slider' && values.size === 1
    if (isStuck) findings.push({ what: 'no arrow moves a slider', where: `slider number ${place}` })
  }
  return findings
}

async function pressArrow(table: Table, { key }: Way): Promise<readonly [before: Sight, after: Sight]> {
  const before = await look(table)
  await table.page.keyboard.press(key)
  await settle(table.page)
  return [before, await look(table)]
}

async function closeRest({ page }: Table, wanted: number): Promise<void> {
  if ((await page.locator(POPUPS).filter({ visible: true }).count()) <= wanted) return
  await page.keyboard.press('Escape')
  await settle(page)
}

function judgeStep(before: Sight, after: Sight, way: Way, forward: Way): string[] {
  const opened = after.popups.length > before.popups.length ? after.popups.at(-1) : undefined
  if (opened) return judgeOpened(before, opened, way, forward)
  const step = (after.x - before.x) * way.sign
  const hasMore = way === RIGHT ? before.hasMore.right : before.hasMore.left
  if (step > AWAY) return []
  if (step < -AWAY) return hasMore || before.role === 'slider' ? ['an arrow goes to the other side'] : []
  return hasMore ? ['an arrow stays although more stands on that side'] : []
}

function judgeOpened({ x, width, popups }: Sight, opened: Sides, way: Way, forward: Way): string[] {
  const from = popups.at(-1) ?? { left: x, right: x }
  const room = forward === RIGHT ? width - from.right : from.left
  const isAhead = ((opened.left + opened.right) / 2 - x) * forward.sign > 0
  const hasRoom = room > opened.right - opened.left + ROOM_AROUND
  return [...(way === forward ? [] : ['the wrong arrow opens a list']), ...(isAhead || !hasRoom ? [] : ['a list opens on the other side although it has room'])]
}

async function look({ page }: Table): Promise<Sight> {
  return page.evaluate(
    ({ popups, grip }) => {
      const active = document.activeElement ?? document.body
      const role = active.getAttribute('role') ?? active.localName
      const sidesOf = (node: Element): Sides => {
        const { left, right } = node.getBoundingClientRect()
        return { left, right }
      }
      const middleOf = (node: Element): number => (sidesOf(node).left + sidesOf(node).right) / 2
      const { top, bottom } = active.getBoundingClientRect()
      const x = middleOf(active.querySelector(grip) ?? active)
      const around = active.parentElement?.closest('[role]')
      const beside = [...(around?.querySelectorAll(`[role='${role}']:not([aria-disabled='true'])`) ?? [])].filter((node) => {
        const box = node.getBoundingClientRect()
        return node !== active && role !== 'slider' && box.top < bottom && box.bottom > top
      })
      return {
        role,
        words: active.getAttribute('aria-label') ?? active.textContent?.trim().slice(0, 30) ?? '',
        value: active.getAttribute('aria-valuenow'),
        x,
        width: document.documentElement.clientWidth,
        popups: [...document.querySelectorAll(popups)].filter((node) => node.checkVisibility()).map(sidesOf),
        hasMore: { right: beside.some((node) => middleOf(node) > x + 1), left: beside.some((node) => middleOf(node) < x - 1) },
      }
    },
    { popups: POPUPS, grip: GRIP },
  )
}
