import { writeInstance } from '../../parts/instance'
import type { Box } from '../../sliding/edges'
import { THEME_CONFIG } from '../../theme/theme'
import { arrange, floatingBox, type Arrangement, type Frame, type LeastSize } from './leaves-arrange'
import { connectCarry, LEAF, type CarryControl, type CarryPills } from './leaves-carry'
import { leafOf, leavesOf, type DropTarget, type LeavesAxis, type LeavesLayout } from './leaves-layout'
import { connectResize, type ResizeControl } from './leaves-resize'

// ── Constants ─────────────────────────────────────────────────────────────────

const PANE = ":scope > [data-slot='pane']"
const HANDLE = ":scope > [data-slot='handle']"
const NEWS = ":scope > [data-slot='news']"
const CHOSEN = "[data-tab][aria-selected='true'], [data-tab][data-active]"
const TABBABLE =
  ':is(a[href], button, input, select, textarea, summary, iframe, [tabindex], [contenteditable]):not(:disabled, [tabindex="-1"], [aria-hidden="true"], [inert], [inert] *)'
const RAIL = 'rail'
const NOWHERE: Arrangement = { leaves: new Map(), splits: new Map(), edges: [] }
const NO_FRAME: Frame = { width: 0, height: 0, gap: 0, inset: 0, bar: 0 }
const UNFOLDED: LeavesFolds = { folded: new Map(), floating: null }

// ── Types ─────────────────────────────────────────────────────────────────────

export type LeavesScene = {
  readonly layout: LeavesLayout
  readonly least: LeastSize
  readonly pills: CarryPills
  readonly change: (layout: LeavesLayout) => void
  readonly drop: (pane: string, target: DropTarget) => void
}

export type LeavesFolds = { readonly folded: ReadonlyMap<string, LeavesAxis>; readonly floating: string | null }

export type LeavesControl = {
  subscribe(listener: () => void): () => void
  folds(): LeavesFolds
  carried(): string | null
  connect(root: HTMLElement): () => void
  show(scene: LeavesScene): void
  float(leaf: string | null): void
  change(layout: LeavesLayout, news?: string): void
  press(event: KeyboardEvent): void
  tabOf(pane: string): HTMLElement | null
}

type Drive = { settle(): void; carry: CarryControl; disconnect(): void }

type Region = { readonly leaf: string; readonly element: HTMLElement }

// ── Elements ──────────────────────────────────────────────────────────────────

function pixels(value: string): number {
  return Number.parseFloat(value) || 0
}

function isShown(element: Element): boolean {
  return element.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: true })
}

function stopsIn(region: HTMLElement): readonly HTMLElement[] {
  const stops = [region, ...region.querySelectorAll<HTMLElement>(TABBABLE)]
  return stops.filter((stop) => stop.matches(TABBABLE) && isShown(stop))
}

// ── Control ───────────────────────────────────────────────────────────────────

export function createLeaves(): LeavesControl {
  const listeners = new Set<() => void>()
  const written = new WeakMap<HTMLElement, string>()
  let scene: LeavesScene | undefined
  let folds = UNFOLDED
  let carried: string | null = null
  let frame = NO_FRAME
  let places = NOWHERE
  let host: HTMLElement | undefined
  let drive: Drive | undefined

  const notify = (): void => listeners.forEach((listener) => listener())

  const sceneNow = (): LeavesScene => {
    if (!scene) throw new Error('Tessera: <Leaves> is driven before it is shown.')
    return scene
  }

  const write = (element: HTMLElement, { x, y, width, height }: Box): void => {
    const text = `${x} ${y} ${width} ${height}`
    if (written.get(element) === text) return
    written.set(element, text)
    writeInstance(element, { '--ts-i-x': `${x}px`, '--ts-i-y': `${y}px`, '--ts-i-inline-size': `${width}px`, '--ts-i-block-size': `${height}px` })
  }

  // ── Places ──────────────────────────────────────────────────────────────────

  const boxOf = (layout: LeavesLayout, leaf: string): Box | undefined => {
    const place = places.leaves.get(leaf)
    return (place?.folded && folds.floating === leaf ? floatingBox(layout, leaf, places, sceneNow().least, frame) : undefined) ?? place?.box
  }

  const place = (root: HTMLElement, layout: LeavesLayout): void => {
    places = arrange(layout, sceneNow().least, frame)
    for (const element of root.querySelectorAll<HTMLElement>(LEAF)) {
      const id = element.dataset.leaf ?? ''
      const box = element.dataset.slot === RAIL ? places.leaves.get(id)?.box : boxOf(layout, id)
      if (box) write(element, box)
    }
    for (const element of root.querySelectorAll<HTMLElement>(PANE)) {
      const leaf = leafOf(layout, element.dataset.pane ?? '')
      const box = leaf && boxOf(layout, leaf.id)
      if (!box) continue
      const bar = leaf.bar === 'hidden' ? 0 : frame.bar
      write(element, { ...box, y: box.y + bar, height: Math.max(0, box.height - bar) })
    }
    for (const element of root.querySelectorAll<HTMLElement>(HANDLE)) {
      const edge = places.edges.find(({ split, index }) => split === element.dataset.split && String(index) === element.dataset.index)
      if (edge) write(element, edge.box)
    }
  }

  const refold = (): void => {
    const folded = new Map([...places.leaves].flatMap(([id, leaf]) => (leaf.folded ? [[id, leaf.folded] as const] : [])))
    const floating = folds.floating !== null && folded.has(folds.floating) ? folds.floating : null
    const same = floating === folds.floating && folded.size === folds.folded.size && [...folded].every(([id, axis]) => folds.folded.get(id) === axis)
    if (same) return
    folds = { folded, floating }
    notify()
  }

  const settle = (root: HTMLElement): void => {
    const style = getComputedStyle(root)
    frame = {
      width: root.clientWidth,
      height: root.clientHeight,
      gap: pixels(style.columnGap),
      inset: pixels(style.paddingLeft),
      bar: pixels(style.scrollPaddingTop),
    }
    place(root, sceneNow().layout)
    refold()
  }

  // ── Changes ─────────────────────────────────────────────────────────────────

  const change = (next: LeavesLayout, news?: string): void => {
    const now = sceneNow()
    if (next === now.layout) return
    const status = host?.querySelector(NEWS)
    if (status && news !== undefined) status.textContent = news
    now.change(next)
    queueMicrotask(() => drive?.settle())
  }

  const hold = (pane: string | null): void => {
    if (pane === carried) return
    carried = pane
    notify()
  }

  const tabOf = (pane: string): HTMLElement | null =>
    [...(host?.querySelectorAll<HTMLElement>(`${LEAF} [data-tab]`) ?? [])].find((tab) => tab.dataset.tab === pane && isShown(tab)) ?? null

  // ── Focus ───────────────────────────────────────────────────────────────────

  const regionsIn = (root: HTMLElement): readonly Region[] => {
    const leaves = [...root.querySelectorAll<HTMLElement>(LEAF)].filter(isShown)
    const panes = [...root.querySelectorAll<HTMLElement>(PANE)].filter(isShown)
    return leavesOf(sceneNow().layout.root).flatMap(({ id, active }) => [
      ...leaves.filter((leaf) => leaf.dataset.leaf === id).map((element) => ({ leaf: id, element })),
      ...panes.filter((pane) => pane.dataset.pane === active).map((element) => ({ leaf: id, element })),
    ])
  }

  const enter = (regions: readonly Region[], leaf: string): void => {
    const own = regions.filter((region) => region.leaf === leaf).map(({ element }) => element)
    const chosen = own.map((element) => element.querySelector<HTMLElement>(CHOSEN)).find((tab) => tab !== null)
    const target = chosen ?? own.at(-1)
    target?.focus({ preventScroll: true })
  }

  const cycle = (root: HTMLElement, event: KeyboardEvent): void => {
    const regions = regionsIn(root)
    const leaves = [...new Set(regions.map(({ leaf }) => leaf))]
    const now = regions.find(({ element }) => element.contains(root.ownerDocument.activeElement))?.leaf
    const from = now === undefined ? (event.shiftKey ? 0 : -1) : leaves.indexOf(now)
    const next = leaves[(from + (event.shiftKey ? -1 : 1) + leaves.length) % leaves.length]
    if (next === undefined) return
    event.preventDefault()
    enter(regions, next)
  }

  const step = (root: HTMLElement, event: KeyboardEvent): void => {
    const active = root.ownerDocument.activeElement
    const handles = [...root.querySelectorAll<HTMLElement>(HANDLE)]
    const elements = [...regionsIn(root).map(({ element }) => element), ...handles]
    const at = elements.findIndex((element) => element.contains(active))
    const stops = elements[at] ? stopsIn(elements[at]) : []
    if (at < 0 || active !== (event.shiftKey ? stops[0] : stops.at(-1))) return
    const rest = event.shiftKey ? elements.slice(0, at).reverse() : elements.slice(at + 1)
    const next = rest.map((element) => (event.shiftKey ? stopsIn(element).at(-1) : stopsIn(element)[0])).find((stop) => stop !== undefined)
    if (!next) return
    event.preventDefault()
    next.focus()
  }

  const float = (leaf: string | null): void => {
    if (leaf === folds.floating) return
    const back = folds.floating
    folds = { ...folds, floating: leaf }
    notify()
    queueMicrotask(() => {
      if (!host) return
      const regions = regionsIn(host)
      if (leaf !== null) enter(regions, leaf)
      else if (back !== null && !host.contains(host.ownerDocument.activeElement)) enter(regions, back)
    })
  }

  const press = (event: KeyboardEvent): void => {
    if (!host || event.defaultPrevented || !(event.target instanceof Node) || !host.contains(event.target)) return
    if (event.key === 'F6') cycle(host, event)
    if (event.key === 'Tab') step(host, event)
    if (event.key !== 'Escape' || folds.floating === null) return
    event.preventDefault()
    float(null)
  }

  // ── Life ────────────────────────────────────────────────────────────────────

  const connect = (root: HTMLElement): (() => void) => {
    const listening = new AbortController()
    const { signal } = listening
    const settleNow = (): void => settle(root)
    const resizes = new ResizeObserver(settleNow)
    const view = () => ({ layout: sceneNow().layout, least: sceneNow().least, frame, places })
    const carry = connectCarry({ root, view, pills: () => sceneNow().pills, hold, drop: (pane, target) => sceneNow().drop(pane, target) })
    const resize: ResizeControl = connectResize({
      root,
      layout: () => sceneNow().layout,
      places: () => places,
      place: (layout) => {
        place(root, layout)
        resize.describe()
      },
      commit: change,
    })
    const leave = (event: PointerEvent): void => {
      const { floating } = folds
      const target = event.target instanceof Node ? event.target : null
      if (floating === null || regionsIn(root).some(({ leaf, element }) => leaf === floating && element.contains(target))) return
      float(null)
    }
    host = root
    drive = {
      settle() {
        settleNow()
        resize.describe()
      },
      carry,
      disconnect() {
        carry.disconnect()
        resize.disconnect()
        resizes.disconnect()
        listening.abort()
      },
    }
    root.addEventListener('pointerdown', leave, { signal })
    window.addEventListener(THEME_CONFIG.changeEvent, settleNow, { signal })
    resizes.observe(root)
    return () => {
      drive?.disconnect()
      drive = undefined
      host = undefined
    }
  }

  return {
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    folds: () => folds,
    carried: () => carried,
    connect,
    show(next) {
      if (scene && scene.layout !== next.layout) drive?.carry.cancel()
      scene = next
      drive?.settle()
    },
    float,
    change,
    press,
    tabOf,
  }
}
