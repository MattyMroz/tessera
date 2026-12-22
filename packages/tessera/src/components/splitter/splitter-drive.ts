import { writeInstance } from '../../parts/instance'
import { bandStretch, TAP_SLOP } from '../../parts/range'
import { readMotion } from '../../sliding/motion'
import { dragTo, reopened, sharedBy, shutAt, turned, turnOf, type Limit, type Pair, type Side, type Split } from './splitter-split'

// ── Constants ─────────────────────────────────────────────────────────────────

export const LEAST_PANEL = 120

const WEIGHT_OF_SHARE = 1000
const SHARE_DIGITS = 4
const PERCENT = 100
const PRIMARY_BUTTON = 0
const NO_BUTTONS = 0
const DOUBLE = 2
const NO_STOPS: readonly number[] = []
const SIDES = ['before', 'after'] as const
const PANEL = "[data-slot='panel']"
const HANDLE = "[data-slot='handle']"
const BAR = "[data-slot='bar']"
const RTL = ':dir(rtl)'
const COLLAPSED = 'data-collapsed'
const DRAGGING = 'data-dragging'
const HELD = 'data-held'
const OVER = 'data-over'
const ANCHOR = 'data-anchor'
const CROWDED = 'data-crowded'

// ── Types ─────────────────────────────────────────────────────────────────────

export type PanelRules = Limit & {
  readonly share: number
  readonly collapsed: boolean
  readonly onCollapse: (collapsed: boolean) => void
}

export type SplitterRules = {
  snap(): readonly number[]
  onShares(shares: readonly number[]): void
}

export type SplitterControl = {
  put(panel: HTMLElement, rules: PanelRules): () => void
  connect(root: HTMLElement, rules: SplitterRules): () => void
}

type Axis = {
  readonly way: number
  readonly length: 'width' | 'height'
  readonly layout: 'offsetWidth' | 'offsetHeight'
  readonly gap: 'columnGap' | 'rowGap'
  readonly edge: (box: DOMRect) => number
  readonly along: (event: PointerEvent) => number
  readonly crossLength: 'width' | 'height'
  readonly crossLayout: 'offsetWidth' | 'offsetHeight'
  readonly across: (event: PointerEvent, strip: DOMRect) => number
  readonly lead: (bar: HTMLElement, offset: string) => void
}

type Panels = Readonly<Record<Side, HTMLElement>>

type Hinge = Panels & {
  readonly axis: Axis
  readonly handle: HTMLElement
  readonly pair: Pair
  readonly perPixel: number
  readonly others: ReadonlyMap<HTMLElement, number>
  readonly kept: Readonly<Record<Side, number>>
  readonly position: number
  readonly start: Split
}

type Grip = {
  readonly hinge: Hinge
  readonly pointer: number
  readonly origin: number
  readonly strip: DOMRect
  readonly band: number
  readonly listening: AbortController
  at: number
  still: boolean
  shown: Split
}

type Pose = { readonly element: HTMLElement; readonly from: Keyframe }

type Drive = { show(): void; disconnect(): void }

// ── Axes ──────────────────────────────────────────────────────────────────────

function isVertical(root: HTMLElement): boolean {
  return root.getAttribute('data-orientation') === 'vertical'
}

function axisOf(root: HTMLElement): Axis {
  if (isVertical(root)) {
    return {
      way: 1,
      length: 'height',
      layout: 'offsetHeight',
      gap: 'rowGap',
      edge: ({ top }) => top,
      along: ({ clientY }) => clientY,
      crossLength: 'width',
      crossLayout: 'offsetWidth',
      across: ({ clientX }, { left, width }) => clientX - left - width / 2,
      lead: (bar, offset) => writeInstance(bar, { '--ts-i-inline-size': offset }),
    }
  }
  const way = root.matches(RTL) ? -1 : 1
  return {
    way,
    length: 'width',
    layout: 'offsetWidth',
    gap: 'columnGap',
    edge: ({ left, right }) => (way > 0 ? left : -right),
    along: ({ clientX }) => way * clientX,
    crossLength: 'height',
    crossLayout: 'offsetHeight',
    across: ({ clientY }, { top, height }) => clientY - top - height / 2,
    lead: (bar, offset) => writeInstance(bar, { '--ts-i-block-size': offset }),
  }
}

// ── Elements ──────────────────────────────────────────────────────────────────

export function weightOf(share: number): number {
  return share * WEIGHT_OF_SHARE
}

function total(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0)
}

function isPart(element: Element | null | undefined, part: string): element is HTMLElement {
  return element instanceof HTMLElement && element.matches(part)
}

function partsOf(root: HTMLElement, part: string): HTMLElement[] {
  return Array.from(root.children).filter((child) => isPart(child, part))
}

function panelsBeside(handle: HTMLElement): Panels | undefined {
  const { previousElementSibling: before, nextElementSibling: after } = handle
  return isPart(before, PANEL) && isPart(after, PANEL) ? { before, after } : undefined
}

function isShut(panel: HTMLElement): boolean {
  return panel.hasAttribute(COLLAPSED)
}

function storedWeight(panel: HTMLElement): number {
  return Number(panel.style.getPropertyValue('--ts-i-value'))
}

function stay(event: Event): void {
  event.preventDefault()
}

function describe(handle: HTMLElement, name: string, value: string): void {
  if (handle.getAttribute(name) !== value) handle.setAttribute(name, value)
}

function announce(handle: HTMLElement, { room, before, after }: Pair, position: number): void {
  const percent = (pixels: number): string => String(room > 0 ? Math.round((Math.min(room, Math.max(0, pixels)) / room) * PERCENT) : 0)
  describe(handle, 'aria-valuemin', percent(before.collapsible ? 0 : before.min))
  describe(handle, 'aria-valuemax', percent(after.collapsible ? room : Math.max(before.min, room - after.min)))
  describe(handle, 'aria-valuenow', percent(position))
}

function slacken(elements: readonly HTMLElement[]): readonly Pose[] {
  const poses = elements
    .filter((element) => element.hasAttribute(OVER))
    .map((element) => {
      const { scale, translate } = getComputedStyle(element)
      return { element, from: { scale, translate } }
    })
  for (const { element } of poses) {
    writeInstance(element, { '--ts-i-stretch': 0 })
    element.removeAttribute(OVER)
  }
  return poses
}

function springBack(poses: readonly Pose[], root: HTMLElement): readonly Animation[] {
  const duration = poses.length > 0 ? readMotion(root).choice : 0
  if (duration <= 0) return []
  const easing = getComputedStyle(root).getPropertyValue('--ts-motion-ease-elastic')
  return poses.map(({ element, from }) => element.animate([from, {}], { duration, easing }))
}

// ── Driver ────────────────────────────────────────────────────────────────────

function drive(root: HTMLElement, rules: ReadonlyMap<Element, PanelRules>, { snap, onShares }: SplitterRules): Drive {
  const settled = new WeakSet(partsOf(root, PANEL).filter(isShut))
  let springs: readonly Animation[] = []
  let held: Grip | undefined
  let taps = 0

  const limitOf = (panel: HTMLElement): Limit => rules.get(panel) ?? { min: 0, collapsible: false }

  const handleAt = (target: EventTarget | null): HTMLElement | undefined => {
    const handle = target instanceof Element ? target.closest(HANDLE) : null
    return isPart(handle, HANDLE) && handle.parentElement === root ? handle : undefined
  }

  const gapOf = (axis: Axis): number => Number.parseFloat(getComputedStyle(root)[axis.gap])

  const halt = (): void => {
    springs.forEach((spring) => spring.cancel())
    springs = []
  }

  const hingeAt = (handle: HTMLElement): Hinge | undefined => {
    const beside = panelsBeside(handle)
    if (!beside) return undefined
    halt()
    const { before, after } = beside
    const axis = axisOf(root)
    const panels = partsOf(root, PANEL)
    const sizes = new Map(panels.map((panel) => [panel, panel.getBoundingClientRect()[axis.length]]))
    const sizeOf = (panel: HTMLElement): number => sizes.get(panel) ?? 0
    const strip = handle.getBoundingClientRect()
    const gap = gapOf(axis)
    const open = panels.filter((panel) => !isShut(panel))
    const perPixel = total(open.map(storedWeight)) / total(open.map(sizeOf))
    if (!Number.isFinite(perPixel) || perPixel <= 0) return undefined
    const keptBy = (panel: HTMLElement): number => (isShut(panel) ? storedWeight(panel) / perPixel : sizeOf(panel))
    const shut = isShut(before) ? 'before' : isShut(after) ? 'after' : null
    const size = { before: sizeOf(before), after: sizeOf(after) }
    const origin = shut === 'before' ? after : before
    return {
      ...beside,
      axis,
      handle,
      pair: { room: size.before + size.after - (shut ? gap : 0), gap, before: limitOf(before), after: limitOf(after) },
      perPixel,
      others: new Map(open.filter((panel) => panel !== before && panel !== after).map((panel) => [panel, sizeOf(panel) * perPixel])),
      kept: { before: keptBy(before), after: keptBy(after) },
      position: shut ? axis.edge(strip) + (strip[axis.length] - gap) / 2 - axis.edge(origin.getBoundingClientRect()) : size.before,
      start: { ...size, shut, over: 0, held: false },
    }
  }

  const hingeOf = (panel: HTMLElement): Hinge | undefined => {
    const handle = [panel.nextElementSibling, panel.previousElementSibling].find((element) => {
      const beside = isPart(element, HANDLE) ? panelsBeside(element) : undefined
      return beside && !isShut(beside.before === panel ? beside.after : beside.before)
    })
    return isPart(handle, HANDLE) ? hingeAt(handle) : undefined
  }

  const shutPanel = (panel: HTMLElement, shut: boolean): void => {
    panel.toggleAttribute(COLLAPSED, shut)
    if (shut) settled.add(panel)
    else settled.delete(panel)
  }

  const place = (hinge: Hinge, split: Split): void => {
    hinge.others.forEach((weight, panel) => writeInstance(panel, { '--ts-i-value': weight }))
    for (const side of SIDES) {
      const panel = hinge[side]
      const shut = split.shut === side
      if (shut && panel.contains(root.ownerDocument.activeElement)) hinge.handle.focus({ preventScroll: true })
      if (shut !== isShut(panel)) shutPanel(panel, shut)
      writeInstance(panel, { '--ts-i-value': (shut ? hinge.kept[side] : split[side]) * hinge.perPixel })
    }
  }

  const fit = (): void => {
    if (held) return
    const axis = axisOf(root)
    const { layout } = axis
    const gap = gapOf(axis)
    const open = partsOf(root, PANEL).filter((panel) => !isShut(panel))
    root.toggleAttribute(CROWDED, total(open.map((panel) => limitOf(panel).min)) + gap * Math.max(0, open.length - 1) > root[layout])
    for (const handle of partsOf(root, HANDLE)) {
      const beside = panelsBeside(handle)
      if (!beside) continue
      const { before, after } = beside
      const room = before[layout] + after[layout] - (isShut(before) || isShut(after) ? gap : 0)
      describe(handle, 'aria-controls', before.id)
      announce(handle, { room, gap, before: limitOf(before), after: limitOf(after) }, before[layout])
    }
  }

  const commit = (hinge: Hinge, split: Split): void => {
    onShares(partsOf(root, PANEL).map((panel) => Number((storedWeight(panel) / WEIGHT_OF_SHARE).toFixed(SHARE_DIGITS))))
    for (const side of SIDES) {
      const shut = split.shut === side
      if (shut !== (hinge.start.shut === side)) rules.get(hinge[side])?.onCollapse(shut)
    }
  }

  const change = (hinge: Hinge, split: Split): void => {
    if (split.before === hinge.start.before && split.shut === hinge.start.shut) return
    place(hinge, split)
    fit()
    commit(hinge, split)
  }

  const lead = (event: PointerEvent, handle: HTMLElement, strip: DOMRect, axis: Axis): void => {
    const bar = handle.querySelector<HTMLElement>(BAR)
    if (!bar) return
    const free = Math.max(0, strip[axis.crossLength] / 2 - bar[axis.crossLayout])
    axis.lead(bar, `${Math.min(free, Math.max(-free, axis.across(event, strip)))}px`)
  }

  const pull = ({ hinge: { handle, before, after, axis }, shown, strip, band }: Grip): void => {
    if (shown.over === 0 && !handle.hasAttribute(OVER)) return
    const reach = Math.sign(shown.over) * bandStretch(Math.abs(shown.over), band)
    const stretch = (element: HTMLElement, part: number, size: number): void => {
      writeInstance(element, { '--ts-i-stretch': size > 0 ? part / size : 0 })
      element.toggleAttribute(OVER, reach !== 0)
    }
    stretch(before, reach, shown.before)
    stretch(after, -reach, shown.after)
    stretch(handle, reach * axis.way, strip[axis.length])
  }

  const release = (): void => {
    const grip = held
    if (!grip) return
    held = undefined
    taps = grip.still ? taps + 1 : 0
    const { hinge, shown } = grip
    const { handle, start } = hinge
    grip.listening.abort()
    if (handle.hasPointerCapture(grip.pointer)) handle.releasePointerCapture(grip.pointer)
    handle.removeAttribute(DRAGGING)
    handle.removeAttribute(HELD)
    const poses = slacken([hinge.before, hinge.after, handle])
    fit()
    springs = springBack(poses, root)
    if (shown.before !== start.before || shown.shut !== start.shut) commit(hinge, shown)
  }

  const follow = (grip: Grip, free: boolean): void => {
    const { hinge, shown } = grip
    const { handle, pair, position } = hinge
    const next = dragTo(position + grip.at - grip.origin, pair, shown.shut, free ? NO_STOPS : snap())
    grip.shown = next
    if (next.before !== shown.before || next.shut !== shown.shut) {
      place(hinge, next)
      announce(handle, pair, next.before)
    }
    handle.toggleAttribute(HELD, next.held)
    pull(grip)
  }

  const move = (event: PointerEvent): void => {
    if (!held || event.pointerId !== held.pointer) return
    if (event.buttons === NO_BUTTONS) {
      release()
      return
    }
    const { hinge, origin, strip } = held
    const { axis, handle } = hinge
    lead(event, handle, strip, axis)
    held.at = axis.along(event)
    held.still = held.still && Math.abs(held.at - origin) <= TAP_SLOP
    follow(held, event.altKey)
  }

  const end = (event: PointerEvent): void => {
    if (event.pointerId === held?.pointer) release()
  }

  const press = (event: KeyboardEvent): void => {
    if (!held || (event.key !== 'Escape' && event.key !== 'Alt')) return
    event.preventDefault()
    if (event.key === 'Alt') {
      follow(held, event.type === 'keydown')
      return
    }
    event.stopPropagation()
    held.shown = held.hinge.start
    place(held.hinge, held.shown)
    release()
  }

  const down = (event: PointerEvent): void => {
    end(event)
    if (event.button !== PRIMARY_BUTTON || held) return
    const handle = handleAt(event.target)
    const hinge = handle && hingeAt(handle)
    if (!hinge) return
    const listening = new AbortController()
    const origin = hinge.axis.along(event)
    held = {
      hinge,
      pointer: event.pointerId,
      origin,
      strip: handle.getBoundingClientRect(),
      band: Number.parseFloat(getComputedStyle(root).getPropertyValue('--ts-size-step')),
      listening,
      at: origin,
      still: true,
      shown: hinge.start,
    }
    hinge.before.setAttribute(ANCHOR, 'start')
    hinge.after.setAttribute(ANCHOR, 'end')
    handle.setAttribute(DRAGGING, '')
    const everywhere = { capture: true, signal: listening.signal }
    const { ownerDocument: page } = root
    page.addEventListener('pointermove', move, everywhere)
    page.addEventListener('pointerup', end, everywhere)
    page.addEventListener('pointercancel', end, everywhere)
    page.addEventListener('dragstart', stay, everywhere)
    page.addEventListener('keydown', press, everywhere)
    page.addEventListener('keyup', press, everywhere)
    handle.setPointerCapture(event.pointerId)
  }

  const hover = (event: PointerEvent): void => {
    const handle = held ? undefined : handleAt(event.target)
    if (handle) lead(event, handle, handle.getBoundingClientRect(), axisOf(root))
  }

  const key = (event: KeyboardEvent): void => {
    const handle = handleAt(event.target)
    if (held || !handle || event.target !== handle || event.altKey || event.ctrlKey || event.metaKey) return
    const turn = turnOf(event.key, isVertical(root), root.matches(RTL))
    const hinge = turn && hingeAt(handle)
    if (!turn || !hinge) return
    event.preventDefault()
    change(hinge, turned(turn, hinge.start, hinge.kept, hinge.pair, event.shiftKey))
  }

  const reset = (event: MouseEvent): void => {
    if (taps < DOUBLE) return
    taps = 0
    const handle = handleAt(event.target)
    const hinge = handle && hingeAt(handle)
    const before = hinge && rules.get(hinge.before)
    const after = hinge && rules.get(hinge.after)
    if (hinge && before && after) change(hinge, sharedBy(before.share, after.share, hinge.pair))
  }

  const show = (): void => {
    if (held) return
    for (const panel of partsOf(root, PANEL)) {
      const shut = isShut(panel)
      if (shut === settled.has(panel)) continue
      panel.toggleAttribute(COLLAPSED, !shut)
      const hinge = hingeOf(panel)
      if (!hinge) {
        shutPanel(panel, shut)
        continue
      }
      const side = hinge.before === panel ? 'before' : 'after'
      place(hinge, shut ? shutAt(side, hinge.pair) : reopened(side, hinge.kept[side], hinge.pair))
    }
    fit()
  }

  const resizes = new ResizeObserver(fit)
  const mutations = new MutationObserver(show)
  resizes.observe(root)
  mutations.observe(root, { childList: true })
  root.addEventListener('pointerdown', down)
  root.addEventListener('pointerover', hover)
  root.addEventListener('pointermove', hover)
  root.addEventListener('keydown', key)
  root.addEventListener('dblclick', reset)
  fit()

  return {
    show,
    disconnect() {
      release()
      halt()
      resizes.disconnect()
      mutations.disconnect()
      root.removeEventListener('pointerdown', down)
      root.removeEventListener('pointerover', hover)
      root.removeEventListener('pointermove', hover)
      root.removeEventListener('keydown', key)
      root.removeEventListener('dblclick', reset)
    },
  }
}

export function createSplitter(): SplitterControl {
  const rules = new Map<Element, PanelRules>()
  let current: Drive | undefined
  return {
    put(panel, next) {
      rules.set(panel, next)
      panel.toggleAttribute(COLLAPSED, next.collapsed)
      current?.show()
      return () => {
        rules.delete(panel)
      }
    },
    connect(root, own) {
      const connected = drive(root, rules, own)
      current = connected
      return () => {
        current = undefined
        connected.disconnect()
      }
    },
  }
}
