import { writeInstance } from '../../parts/instance'
import type { Box } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'
import type { PillSelect } from '../../sliding/pill'
import type { Point } from '../../sliding/targets'
import type { Arrangement, Frame, LeastSize } from './leaves-arrange'
import { previewOf, zoneAt, type Zone } from './leaves-drop'
import { isShown, LEAF, TAB, tabIn } from './leaves-focus'
import { leafOf, type DropTarget, type LeavesLayout } from './leaves-layout'

// ── Constants ─────────────────────────────────────────────────────────────────

const LIFT_SLOP = 6
const MARK = 2
const MARK_INSET = 4
const PRIMARY_BUTTON = 0
const NO_BUTTONS = 0
const BAR = "[data-slot='bar']"
const CARRY = ":scope > [data-slot='carry']"
const GHOST_SPOTS = ":scope > [data-slot='ghosts'] > [data-slot='spot']:not([data-mark])"
const MARK_SPOTS = ":scope > [data-slot='ghosts'] > [data-slot='spot'][data-mark]"
const OFFER = ":scope > [data-slot='offer']"
const WAY = "[data-slot='way']"
const CONTROL = 'button, a[href], input'
const CARRYING = 'data-carrying'
const CARRIED = 'data-carried'
const TRADED = 'data-traded'
const SHOWN = 'data-shown'
const RTL = ':dir(rtl)'

// ── Types ─────────────────────────────────────────────────────────────────────

export type LeavesView = { readonly layout: LeavesLayout; readonly least: LeastSize; readonly frame: Frame; readonly places: Arrangement }

export type CarryPills = { readonly ghost: PillSelect; readonly mark: PillSelect; readonly way: PillSelect }

export type CarryHost = {
  readonly root: HTMLElement
  readonly view: () => LeavesView
  readonly pills: () => CarryPills
  readonly hold: (pane: string | null) => void
  readonly drop: (pane: string, target: DropTarget) => void
}

export type CarryControl = { cancel(): void; disconnect(): void }

type TabBox = { readonly pane: string; readonly box: Box }

type Press = { readonly pointer: number; readonly pane: string; readonly tab: HTMLElement | null; readonly at: Point; readonly listening: AbortController }

type Hold = Press & { readonly home: Point; readonly grab: Point; readonly tabs: ReadonlyMap<string, readonly TabBox[]>; readonly view: LeavesView; zone: Zone | undefined; shown: string }

// ── Boxes ─────────────────────────────────────────────────────────────────────

function markBetween(tabs: readonly Box[], index: number, stacked: boolean, mirrored: boolean): Box | undefined {
  const before = tabs[index - 1]
  const after = tabs[index]
  const near = before ?? after
  if (!near) return undefined
  const along = (tab: Box, end: boolean): number => {
    if (stacked) return end ? tab.y + tab.height : tab.y
    return end !== mirrored ? tab.x + tab.width : tab.x
  }
  const beyond = (mirrored && !stacked) === (before !== undefined) ? -MARK / 2 : MARK / 2
  const middle = before && after ? (along(before, true) + along(after, false)) / 2 : along(near, before !== undefined) + beyond
  const { x, y, width, height } = near
  if (stacked) return { x: x + MARK_INSET, y: middle - MARK / 2, width: width - MARK_INSET - MARK_INSET, height: MARK }
  return { x: middle - MARK / 2, y: y + MARK_INSET, width: MARK, height: height - MARK_INSET - MARK_INSET }
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function connectCarry({ root, view, pills, hold, drop }: CarryHost): CarryControl {
  const page = root.ownerDocument
  const turns = new Map<PillSelect, number>()
  let press: Press | undefined
  let held: Hold | undefined
  let landing: readonly Animation[] = []

  const part = (selector: string): HTMLElement | null => root.querySelector<HTMLElement>(selector)

  const homeOf = (): Point => {
    const { left, top } = root.getBoundingClientRect()
    return { x: left, y: top }
  }

  const boxOf = (element: Element, home: Point): Box => {
    const { left, top, width, height } = element.getBoundingClientRect()
    return { x: left - home.x, y: top - home.y, width, height }
  }

  const whole = (value: number): number => Math.round(value * window.devicePixelRatio) / window.devicePixelRatio

  const put = (element: HTMLElement | null, x: number, y: number): void => {
    if (element) writeInstance(element, { '--ts-i-x': `${x}px`, '--ts-i-y': `${y}px` })
  }

  const tabsIn = (home: Point): ReadonlyMap<string, readonly TabBox[]> =>
    new Map(
      [...root.querySelectorAll<HTMLElement>(LEAF)]
        .filter(isShown)
        .map((leaf) => [leaf.dataset.leaf ?? '', [...leaf.querySelectorAll<HTMLElement>(TAB)].map((tab) => ({ pane: tab.dataset.tab ?? '', box: boxOf(tab, home) }))]),
    )

  const point = (select: PillSelect, spots: string, box: Box | undefined): void => {
    const turn = turns.get(select) ?? 0
    const spot = box && root.querySelectorAll<HTMLElement>(spots)[turn]
    if (!spot) {
      select(null, null)
      return
    }
    turns.set(select, 1 - turn)
    writeInstance(spot, { '--ts-i-x': `${box.x}px`, '--ts-i-y': `${box.y}px`, '--ts-i-inline-size': `${box.width}px`, '--ts-i-block-size': `${box.height}px` })
    select(spot, null)
  }

  // ── Preview ─────────────────────────────────────────────────────────────────

  const preview = ({ pane, view: { layout, least, frame, places }, tabs }: Hold, zone: Zone | undefined): void => {
    const { ghost, mark, way } = pills()
    const target = zone?.target
    const leaf = target?.kind === 'into' ? target.leaf : undefined
    const others = (tabs.get(leaf ?? '') ?? []).filter((tab) => tab.pane !== pane).map(({ box }) => box)
    const stacked = places.leaves.get(leaf ?? '')?.folded === 'columns'
    const own = leafOf(layout, pane)?.id
    point(ghost, GHOST_SPOTS, target && previewOf(layout, pane, target, least, frame))
    point(mark, MARK_SPOTS, target?.kind === 'into' ? markBetween(others, target.index, stacked, root.matches(RTL)) : undefined)
    for (const element of root.querySelectorAll<HTMLElement>(LEAF)) element.toggleAttribute(TRADED, target?.kind === 'swap' && element.dataset.leaf === own)
    const offer = part(OFFER)
    offer?.toggleAttribute(SHOWN, zone?.middle !== undefined)
    if (zone?.middle) way(offer?.querySelectorAll<HTMLElement>(WAY)[target?.kind === 'swap' ? 1 : 0] ?? null, null)
  }

  const follow = (grip: Hold, { clientX, clientY }: PointerEvent): void => {
    const at = { x: clientX - grip.home.x, y: clientY - grip.home.y }
    const tabs = (leaf: string): readonly Box[] => (grip.tabs.get(leaf) ?? []).filter(({ pane }) => pane !== grip.pane).map(({ box }) => box)
    const zone = zoneAt(at, { ...grip.view, pane: grip.pane, tabs, mirrored: root.matches(RTL) })
    const top = whole(at.y - grip.grab.y)
    put(part(CARRY), whole(at.x - grip.grab.x), top)
    if (zone?.middle) put(part(OFFER), whole(zone.middle.x + zone.middle.width / 2), top)
    const shown = JSON.stringify(zone ?? null)
    if (shown === grip.shown) return
    grip.zone = zone
    grip.shown = shown
    preview(grip, zone)
  }

  // ── Hold ────────────────────────────────────────────────────────────────────

  const lift = (from: Press, event: PointerEvent): Hold => {
    landing.forEach((flight) => flight.cancel())
    const home = homeOf()
    const own = from.tab ? boxOf(from.tab, home) : { x: 0, y: 0, width: 0, height: 0 }
    const within = (at: number, length: number): number => Math.max(0, Math.min(length, at))
    const grab = { x: within(from.at.x - home.x - own.x, own.width), y: within(from.at.y - home.y - own.y, own.height) }
    const grip: Hold = { ...from, home, grab, tabs: tabsIn(home), view: view(), zone: undefined, shown: '' }
    root.setPointerCapture(event.pointerId)
    root.setAttribute(CARRYING, '')
    from.tab?.setAttribute(CARRIED, '')
    hold(from.pane)
    return grip
  }

  const land = (pane: string): void => {
    const carry = part(CARRY)
    const tab = tabIn(root, pane)
    const { choice, hoverOut } = readMotion(root)
    if (!carry || !tab || choice <= 0) {
      hold(null)
      return
    }
    const { translate } = getComputedStyle(carry)
    const home = homeOf()
    const goal = boxOf(tab, home)
    const chip = boxOf(carry, home)
    put(carry, whole(goal.x + (goal.width - chip.width) / 2), whole(goal.y + (goal.height - chip.height) / 2))
    landing = [
      carry.animate([{ translate }, {}], { duration: choice, easing: getComputedStyle(root).getPropertyValue('--ts-motion-ease-emphasized') }),
      carry.animate([{}, { opacity: 0 }], { duration: hoverOut, delay: Math.max(0, choice - hoverOut), fill: 'forwards' }),
    ]
    void Promise.all(landing.map((flight) => flight.finished)).then(
      () => {
        hold(null)
        landing.forEach((flight) => flight.cancel())
      },
      () => undefined,
    )
  }

  const finish = (target?: DropTarget): void => {
    const grip = held
    press?.listening.abort()
    press = undefined
    held = undefined
    if (!grip) return
    if (root.hasPointerCapture(grip.pointer)) root.releasePointerCapture(grip.pointer)
    preview(grip, undefined)
    root.removeAttribute(CARRYING)
    grip.tab?.removeAttribute(CARRIED)
    if (target) drop(grip.pane, target)
    queueMicrotask(() => land(grip.pane))
  }

  // ── Pointer ─────────────────────────────────────────────────────────────────

  const move = (event: PointerEvent): void => {
    if (!press || event.pointerId !== press.pointer) return
    if (event.buttons === NO_BUTTONS) {
      finish()
      return
    }
    if (!held && Math.hypot(event.clientX - press.at.x, event.clientY - press.at.y) < LIFT_SLOP) return
    held ??= lift(press, event)
    follow(held, event)
  }

  const down = (event: PointerEvent): void => {
    if (press && event.pointerId !== press.pointer) return
    finish()
    const target = event.target instanceof Element ? event.target : null
    const leaf = [...root.querySelectorAll<HTMLElement>(LEAF)].find((element) => element.contains(target))
    if (event.button !== PRIMARY_BUTTON || !leaf || !target?.closest(`${TAB}, ${BAR}`)) return
    const tab = target.closest<HTMLElement>(TAB)
    const pane = tab?.dataset.tab ?? leaf.dataset.active
    if (pane === undefined || (!tab && target.closest(CONTROL))) return
    const listening = new AbortController()
    const everywhere = { capture: true, signal: listening.signal }
    press = { pointer: event.pointerId, pane, tab: tab ?? tabIn(root, pane) ?? null, at: { x: event.clientX, y: event.clientY }, listening }
    page.addEventListener('pointermove', move, everywhere)
    page.addEventListener('pointerup', (up) => up.pointerId === press?.pointer && finish(held?.zone?.target), everywhere)
    page.addEventListener('pointercancel', (lost) => lost.pointerId === press?.pointer && finish(), everywhere)
    page.addEventListener('dragstart', (drag) => drag.preventDefault(), everywhere)
    page.addEventListener(
      'keydown',
      (key) => {
        if (key.key !== 'Escape' || !held) return
        key.preventDefault()
        key.stopPropagation()
        finish()
      },
      everywhere,
    )
  }

  root.addEventListener('pointerdown', down)
  return {
    cancel: () => finish(),
    disconnect() {
      finish()
      landing.forEach((flight) => flight.cancel())
      root.removeEventListener('pointerdown', down)
    },
  }
}
