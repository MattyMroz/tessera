import type { Drag } from '../../behavior/drag'
import { writeInstance } from '../../parts/instance'
import { bandStretch, TAP_SLOP } from '../../parts/range'
import { readMotion } from '../../sliding/motion'
import { dragTo, turned, turnOf, type Limit, type Pair, type Split } from '../splitter/splitter-split'
import { sharesOf, type Arrangement, type SplitPlace } from './leaves-arrange'
import { evenSplit, resizeSplit, splitOf, type LeavesLayout, type SplitNode } from './leaves-layout'

// ── Constants ─────────────────────────────────────────────────────────────────

const MAGNETS: readonly number[] = [1 / 4, 1 / 2, 3 / 4]
const NO_MAGNETS: readonly number[] = []
const PERCENT = 100
const HANDLE = "[data-slot='handle']"
const DASH = "[data-slot='dash']"
const DRAGGING = 'data-dragging'
const HELD = 'data-held'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ResizeHost = {
  readonly root: HTMLElement
  readonly layout: () => LeavesLayout
  readonly places: () => Arrangement
  readonly place: (layout: LeavesLayout) => void
  readonly commit: (layout: LeavesLayout) => void
}

export type ResizeControl = {
  grab(handle: HTMLElement, event: PointerEvent): Drag | undefined
  describe(): void
  disconnect(): void
}

type Hinge = {
  readonly layout: LeavesLayout
  readonly split: SplitNode
  readonly place: SplitPlace
  readonly index: number
  readonly pair: Pair
  readonly start: Split
}

type Strip = { readonly dash: HTMLElement | null; readonly upright: boolean; readonly middle: number; readonly reach: number }

// ── Driver ────────────────────────────────────────────────────────────────────

export function connectResize({ root, layout, places, place, commit }: ResizeHost): ResizeControl {
  const listening = new AbortController()
  let cancelNow: (() => void) | undefined

  const handleAt = (target: EventTarget | null): HTMLElement | undefined => {
    const handle = target instanceof Element ? target.closest<HTMLElement>(HANDLE) : null
    return handle?.parentElement === root ? handle : undefined
  }

  const hingeAt = (handle: HTMLElement): Hinge | undefined => {
    const now = layout()
    const index = Number(handle.dataset.index)
    const split = splitOf(now, handle.dataset.split ?? '')
    const found = split && places().splits.get(split.id)
    if (!split || !found) return undefined
    const limit = (at: number): Limit => ({ min: found.least[at] ?? 0, collapsible: false })
    const before = found.sizes[index] ?? 0
    const after = found.sizes[index + 1] ?? 0
    const pair = { room: before + after, gap: 0, before: limit(index), after: limit(index + 1) }
    return { layout: now, split, place: found, index, pair, start: { before, after, shut: null, over: 0, held: false } }
  }

  const resized = ({ layout: from, split, place: found, index }: Hinge, { before, after }: Split): LeavesLayout =>
    resizeSplit(from, split.id, sharesOf(split, found, found.sizes.with(index, before).with(index + 1, after)))

  const isUpright = (handle: HTMLElement): boolean => handle.getAttribute('aria-orientation') === 'vertical'

  // ── Dash ────────────────────────────────────────────────────────────────────

  const stripOf = (handle: HTMLElement): Strip => {
    const dash = handle.querySelector<HTMLElement>(DASH)
    const { left, top, width, height } = handle.getBoundingClientRect()
    const upright = isUpright(handle)
    const long = upright ? height : width
    return { dash, upright, middle: (upright ? top : left) + long / 2, reach: (long - ((upright ? dash?.offsetHeight : dash?.offsetWidth) ?? 0)) / 2 }
  }

  const aim = ({ clientX, clientY }: PointerEvent, { dash, upright, middle, reach }: Strip, pull: number): void => {
    if (!dash) return
    const follow = Math.max(-reach, Math.min(reach, (upright ? clientY : clientX) - middle))
    writeInstance(dash, { '--ts-i-x': `${upright ? pull : follow}px`, '--ts-i-y': `${upright ? follow : pull}px` })
  }

  const springBack = ({ dash, upright }: Strip): void => {
    if (!dash) return
    const { translate } = getComputedStyle(dash)
    writeInstance(dash, { [upright ? '--ts-i-x' : '--ts-i-y']: '0px' })
    const { choice } = readMotion(root)
    if (choice > 0) dash.animate([{ translate }, {}], { duration: choice, easing: getComputedStyle(root).getPropertyValue('--ts-motion-ease-elastic') })
  }

  // ── Grip ────────────────────────────────────────────────────────────────────

  const grab = (handle: HTMLElement, event: PointerEvent): Drag | undefined => {
    const hinge = hingeAt(handle)
    if (!hinge) return undefined
    const { pair, start, split } = hinge
    const along = ({ clientX, clientY }: PointerEvent): number => (split.axis === 'columns' ? clientX : clientY)
    const origin = along(event)
    const strip = stripOf(handle)
    const band = Number.parseFloat(getComputedStyle(root).getPropertyValue('--ts-size-step'))
    const keys = new AbortController()
    let shown = start
    let still = true

    const letGo = (): void => {
      cancelNow = undefined
      keys.abort()
      handle.removeAttribute(DRAGGING)
      handle.removeAttribute(HELD)
      if (shown.over !== 0) springBack(strip)
    }
    const cancel = (): void => {
      place(hinge.layout)
      letGo()
    }
    const escape = (press: KeyboardEvent): void => {
      if (press.key !== 'Escape') return
      press.preventDefault()
      press.stopPropagation()
      cancel()
    }

    cancelNow?.()
    cancelNow = cancel
    handle.setAttribute(DRAGGING, '')
    root.ownerDocument.addEventListener('keydown', escape, { capture: true, signal: keys.signal })
    return {
      move(to) {
        if (keys.signal.aborted) return
        const way = along(to) - origin
        still = still && Math.abs(way) <= TAP_SLOP
        const next = still ? start : dragTo(start.before + way, pair, null, to.altKey ? NO_MAGNETS : MAGNETS)
        if (next.before !== shown.before) place(resized(hinge, next))
        shown = next
        handle.toggleAttribute(HELD, next.held)
        aim(to, strip, Math.sign(next.over) * bandStretch(Math.abs(next.over), band))
      },
      end() {
        if (keys.signal.aborted) return
        letGo()
        if (shown.before !== start.before) commit(resized(hinge, shown))
      },
    }
  }

  // ── Rest ────────────────────────────────────────────────────────────────────

  const hover = (event: PointerEvent): void => {
    const handle = cancelNow ? undefined : handleAt(event.target)
    if (handle) aim(event, stripOf(handle), 0)
  }

  const key = (event: KeyboardEvent): void => {
    const handle = handleAt(event.target)
    if (cancelNow || !handle || event.altKey || event.ctrlKey || event.metaKey) return
    const turn = turnOf(event.key, !isUpright(handle), false)
    const hinge = turn && hingeAt(handle)
    if (!turn || !hinge || turn === 'toggle') return
    event.preventDefault()
    const next = turned(turn, hinge.start, hinge.start, hinge.pair, event.shiftKey)
    if (next.before !== hinge.start.before) commit(resized(hinge, next))
  }

  const even = (event: MouseEvent): void => {
    const handle = handleAt(event.target)
    const hinge = handle && hingeAt(handle)
    if (hinge) commit(evenSplit(hinge.layout, hinge.split.id, hinge.index))
  }

  const { signal } = listening
  root.addEventListener('pointerover', hover, { signal })
  root.addEventListener('pointermove', hover, { signal })
  root.addEventListener('keydown', key, { signal })
  root.addEventListener('dblclick', even, { signal })

  return {
    grab,
    describe() {
      for (const handle of root.querySelectorAll<HTMLElement>(`:scope > ${HANDLE}`)) {
        const found = places().splits.get(handle.dataset.split ?? '')
        const index = Number(handle.dataset.index)
        const before = found?.sizes[index] ?? 0
        const room = before + (found?.sizes[index + 1] ?? 0)
        const values = { 'aria-valuenow': before, 'aria-valuemin': found?.least[index] ?? 0, 'aria-valuemax': room - (found?.least[index + 1] ?? 0) }
        for (const [name, value] of Object.entries(values)) {
          const percent = String(Math.round((room > 0 ? value / room : 0) * PERCENT))
          if (handle.getAttribute(name) !== percent) handle.setAttribute(name, percent)
        }
      }
    },
    disconnect() {
      cancelNow?.()
      listening.abort()
    },
  }
}
