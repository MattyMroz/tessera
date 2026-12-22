import { writeInstance } from '../../parts/instance'
import type { Box } from '../../sliding/edges'
import { THEME_CONFIG } from '../../theme/theme'
import { arrange, floatingBox, type Arrangement, type Frame, type LeastSize } from './leaves-arrange'
import { connectCarry, type CarryControl, type CarryPills } from './leaves-carry'
import { cycleLeaves, enterLeaf, HANDLE, isShown, LEAF, PANE, regionsIn, stepRegions, TAB, targetOf } from './leaves-focus'
import { leafOf, type DropTarget, type LeavesAxis, type LeavesLayout } from './leaves-layout'
import { connectResize, type ResizeControl } from './leaves-resize'

// ── Constants ─────────────────────────────────────────────────────────────────

const NEWS = ":scope > [data-slot='news']"
const LIST = ":scope > [data-slot='bar'] [data-slot='list']"
const RAIL = 'rail'
const TIGHT = 'data-tight'
const LOOSE = 'data-loose'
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
  change(layout: LeavesLayout, news?: string, focus?: string): void
  press(event: KeyboardEvent): void
  targetOf(pane: string): HTMLElement | undefined
}

type Drive = { settle(): void; carry: CarryControl; disconnect(): void }

type TabsRoom = { readonly text: string; readonly width: number }

function pixels(value: string): number {
  return Number.parseFloat(value) || 0
}

// ── Control ───────────────────────────────────────────────────────────────────

export function createLeaves(): LeavesControl {
  const listeners = new Set<() => void>()
  const written = new WeakMap<HTMLElement, string>()
  let wanted = new WeakMap<HTMLElement, TabsRoom>()
  let scene: LeavesScene | undefined
  let folds = UNFOLDED
  let carried: string | null = null
  let frame = NO_FRAME
  let rim = 0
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

  // ── Bars ────────────────────────────────────────────────────────────────────

  const measureTabs = (root: HTMLElement): void => {
    const changed = [...root.querySelectorAll<HTMLElement>(LEAF)].flatMap((leaf) => {
      const list = leaf.querySelector<HTMLElement>(LIST)
      return list && wanted.get(leaf)?.text !== list.textContent ? [{ leaf, list }] : []
    })
    for (const { leaf } of changed) {
      leaf.removeAttribute(TIGHT)
      leaf.setAttribute(LOOSE, '')
    }
    for (const { leaf, list } of changed) wanted.set(leaf, { text: list.textContent, width: list.scrollWidth })
    for (const { leaf } of changed) leaf.removeAttribute(LOOSE)
  }

  const tighten = (leaf: HTMLElement, width: number): void => {
    const tight = (wanted.get(leaf)?.width ?? 0) > width - frame.bar - rim - rim
    if (tight === leaf.hasAttribute(TIGHT)) return
    leaf.toggleAttribute(TIGHT, tight)
    for (const tab of leaf.querySelectorAll<HTMLElement>(TAB)) {
      if (tight) tab.title = tab.getAttribute('aria-label') ?? ''
      else tab.removeAttribute('title')
    }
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
      const rail = element.dataset.slot === RAIL
      const box = rail ? places.leaves.get(id)?.box : boxOf(layout, id)
      if (!box) continue
      write(element, box)
      if (!rail) tighten(element, box.width)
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
    rim = pixels(style.rowGap)
    measureTabs(root)
    place(root, sceneNow().layout)
    refold()
  }

  // ── Changes ─────────────────────────────────────────────────────────────────

  const change = (next: LeavesLayout, news?: string, focus?: string): void => {
    const now = sceneNow()
    if (next === now.layout) return
    const status = host?.querySelector(NEWS)
    if (status && news !== undefined) status.textContent = news
    now.change(next)
    queueMicrotask(() => {
      drive?.settle()
      if (host && focus !== undefined) targetOf(host, focus)?.focus({ preventScroll: true })
    })
  }

  const hold = (pane: string | null): void => {
    if (pane === carried) return
    carried = pane
    notify()
  }

  const float = (leaf: string | null): void => {
    if (leaf === folds.floating) return
    const back = folds.floating
    folds = { ...folds, floating: leaf }
    notify()
    queueMicrotask(() => {
      const next = leaf ?? back
      const { activeElement } = document
      const lost = !activeElement || !host?.contains(activeElement) || !isShown(activeElement)
      if (host && next !== null && (leaf !== null || lost)) enterLeaf(host, sceneNow().layout, next)
    })
  }

  const press = (event: KeyboardEvent): void => {
    if (!host || event.defaultPrevented || !(event.target instanceof Node) || !host.contains(event.target)) return
    const { layout } = sceneNow()
    if (event.key === 'F6') cycleLeaves(host, layout, event)
    if (event.key === 'Tab') stepRegions(host, layout, event)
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
    const leave = ({ target }: PointerEvent): void => {
      const { floating } = folds
      if (floating === null || !(target instanceof Node)) return
      if (!regionsIn(root, sceneNow().layout).some(({ leaf, element }) => leaf === floating && element.contains(target))) float(null)
    }
    const restyle = (): void => {
      wanted = new WeakMap()
      settleNow()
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
    window.addEventListener(THEME_CONFIG.changeEvent, restyle, { signal })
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
    targetOf: (pane) => host && targetOf(host, pane),
  }
}
