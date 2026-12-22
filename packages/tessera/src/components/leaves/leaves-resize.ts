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
const PRIMARY_BUTTON = 0
const NO_BUTTONS = 0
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

export type ResizeControl = { describe(): void; disconnect(): void }

type Hinge = {
  readonly handle: HTMLElement
  readonly layout: LeavesLayout
  readonly split: SplitNode
  readonly place: SplitPlace
  readonly index: number
  readonly pair: Pair
  readonly start: Split
}

type Grip = {
  readonly hinge: Hinge
  readonly pointer: number
  readonly origin: number
  readonly strip: DOMRect
  readonly band: number
  readonly listening: AbortController
  still: boolean
  shown: Split
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function connectResize({ root, layout, places, place, commit }: ResizeHost): ResizeControl {
  const page = root.ownerDocument
  const resting = new AbortController()
  let held: Grip | undefined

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
    return { handle, layout: now, split, place: found, index, pair, start: { before, after, shut: null, over: 0, held: false } }
  }

  const resized = ({ layout: from, split, place: found, index }: Hinge, { before, after }: Split): LeavesLayout =>
    resizeSplit(from, split.id, sharesOf(split, found, found.sizes.with(index, before).with(index + 1, after)))

  const along = ({ split }: Hinge, event: PointerEvent): number => (split.axis === 'columns' ? event.clientX : event.clientY)

  const isUpright = (handle: HTMLElement): boolean => handle.getAttribute('aria-orientation') === 'vertical'

  const aim = (handle: HTMLElement, event: PointerEvent, strip: DOMRect, pull: number): void => {
    const dash = handle.querySelector<HTMLElement>(DASH)
    if (!dash) return
    const upright = isUpright(handle)
    const room = upright ? strip.height - dash.offsetHeight : strip.width - dash.offsetWidth
    const away = upright ? event.clientY - strip.top - strip.height / 2 : event.clientX - strip.left - strip.width / 2
    const follow = Math.max(-room / 2, Math.min(room / 2, away))
    writeInstance(dash, { '--ts-i-x': `${upright ? pull : follow}px`, '--ts-i-y': `${upright ? follow : pull}px` })
  }

  const springBack = (handle: HTMLElement): void => {
    const dash = handle.querySelector<HTMLElement>(DASH)
    if (!dash) return
    const { translate } = getComputedStyle(dash)
    writeInstance(dash, { [isUpright(handle) ? '--ts-i-x' : '--ts-i-y']: '0px' })
    const { choice } = readMotion(root)
    if (choice > 0) dash.animate([{ translate }, {}], { duration: choice, easing: getComputedStyle(root).getPropertyValue('--ts-motion-ease-elastic') })
  }

  const release = (): void => {
    const grip = held
    if (!grip) return
    held = undefined
    const { hinge, pointer, shown, listening } = grip
    const { handle, start } = hinge
    listening.abort()
    if (handle.hasPointerCapture(pointer)) handle.releasePointerCapture(pointer)
    handle.removeAttribute(DRAGGING)
    handle.removeAttribute(HELD)
    if (shown.over !== 0) springBack(handle)
    if (shown.before !== start.before) commit(resized(hinge, shown))
  }

  const cancel = (): void => {
    if (!held) return
    held.shown = { ...held.hinge.start, over: held.shown.over }
    place(held.hinge.layout)
    release()
  }

  const move = (event: PointerEvent): void => {
    if (!held || event.pointerId !== held.pointer) return
    if (event.buttons === NO_BUTTONS) {
      release()
      return
    }
    const { hinge, origin, strip, band } = held
    const { handle, pair, start } = hinge
    const way = along(hinge, event) - origin
    held.still = held.still && Math.abs(way) <= TAP_SLOP
    const next = held.still ? start : dragTo(start.before + way, pair, null, event.altKey ? NO_MAGNETS : MAGNETS)
    if (next.before !== held.shown.before) place(resized(hinge, next))
    held.shown = next
    handle.toggleAttribute(HELD, next.held)
    aim(handle, event, strip, Math.sign(next.over) * bandStretch(Math.abs(next.over), band))
  }

  const down = (event: PointerEvent): void => {
    if (event.pointerId === held?.pointer) release()
    if (event.button !== PRIMARY_BUTTON || held) return
    const handle = handleAt(event.target)
    const hinge = handle && hingeAt(handle)
    if (!hinge) return
    const listening = new AbortController()
    held = {
      hinge,
      pointer: event.pointerId,
      origin: along(hinge, event),
      strip: handle.getBoundingClientRect(),
      band: Number.parseFloat(getComputedStyle(root).getPropertyValue('--ts-size-step')),
      listening,
      still: true,
      shown: hinge.start,
    }
    handle.setAttribute(DRAGGING, '')
    handle.setPointerCapture(event.pointerId)
    const everywhere = { capture: true, signal: listening.signal }
    page.addEventListener('pointermove', move, everywhere)
    page.addEventListener('pointerup', (up) => up.pointerId === held?.pointer && release(), everywhere)
    page.addEventListener('pointercancel', (lost) => lost.pointerId === held?.pointer && cancel(), everywhere)
    page.addEventListener(
      'keydown',
      (press) => {
        if (press.key !== 'Escape') return
        press.preventDefault()
        press.stopPropagation()
        cancel()
      },
      everywhere,
    )
  }

  const hover = (event: PointerEvent): void => {
    const handle = held ? undefined : handleAt(event.target)
    if (handle) aim(handle, event, handle.getBoundingClientRect(), 0)
  }

  const key = (event: KeyboardEvent): void => {
    const handle = handleAt(event.target)
    if (held || !handle || event.altKey || event.ctrlKey || event.metaKey) return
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

  const { signal } = resting
  root.addEventListener('pointerdown', down, { signal })
  root.addEventListener('pointerover', hover, { signal })
  root.addEventListener('pointermove', hover, { signal })
  root.addEventListener('keydown', key, { signal })
  root.addEventListener('dblclick', even, { signal })

  return {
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
      cancel()
      resting.abort()
    },
  }
}
