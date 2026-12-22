import { writeInstance } from '../../parts/instance'
import { bandStretch, TAP_SLOP } from '../../parts/range'
import { readMotion } from '../../sliding/motion'
import { perPixel, settle, SHIFT_FACTOR, within, type Scale } from './number-field-values'

// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const NO_BUTTONS = 0
const HOLD_DELAY = 400
const HOLD_PACE = 60
const STRETCH_SHARE = 0.175
const FIELD = "[data-slot='input']"
const STEP = "[data-slot='step']"
const LOCKED = ':disabled, [readonly]'
const SPENT = "[aria-disabled='true']"
const RTL = ':dir(rtl)'
const PRESSING = 'data-pressing'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ScrubOptions = {
  scale(): Scale
  value(): number
  onInput(value: number): void
  onCommit(value: number): void
  onHold(): void
  onStep(steps: number): number
  onStepped(value: number): void
}

type Grip = {
  readonly pointer: number
  readonly from: number
  readonly way: number
  readonly width: number
  readonly height: number
  readonly listening: AbortController
  x: number
  wanted: number
  shown: number
  moved: boolean
}

type Hold = { start(event: PointerEvent): boolean; stop(): void }

// ── Elements ──────────────────────────────────────────────────────────────────

function fieldIn(root: HTMLElement): HTMLInputElement | null {
  return root.querySelector<HTMLInputElement>(FIELD)
}

function isLocked(root: HTMLElement): boolean {
  return fieldIn(root)?.matches(LOCKED) === true
}

function stepAt(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>(STEP) : null
}

// ── Buttons ───────────────────────────────────────────────────────────────────

function connectHold(root: HTMLElement, { onHold, onStep, onStepped }: ScrubOptions): Hold {
  const view = root.ownerDocument.defaultView
  let timer: ReturnType<typeof setTimeout> | undefined
  let button: HTMLElement | undefined
  let value = 0

  const stop = (): void => {
    if (!button) return
    clearTimeout(timer)
    button.removeEventListener('pointerleave', stop)
    view?.removeEventListener('pointerup', stop)
    view?.removeEventListener('pointercancel', stop)
    view?.removeEventListener('blur', stop)
    button = undefined
    onStepped(value)
  }

  const repeat = (steps: number, wait: number): void => {
    if (button?.matches(SPENT)) return
    value = onStep(steps)
    timer = setTimeout(() => repeat(steps, HOLD_PACE), wait)
  }

  return {
    start(event) {
      const pressed = stepAt(event.target)
      if (!pressed) return false
      stop()
      if (pressed.matches(SPENT) || isLocked(root)) return true
      button = pressed
      button.addEventListener('pointerleave', stop)
      view?.addEventListener('pointerup', stop)
      view?.addEventListener('pointercancel', stop)
      view?.addEventListener('blur', stop)
      onHold()
      repeat(Number(pressed.dataset.step) * (event.shiftKey ? SHIFT_FACTOR : 1), HOLD_DELAY)
      return true
    },
    stop,
  }
}

// ── Scrub ─────────────────────────────────────────────────────────────────────

export function connectScrub(root: HTMLElement, options: ScrubOptions): () => void {
  const hold = connectHold(root, options)
  let held: Grip | undefined
  let flight: Animation | undefined

  const editing = (): boolean => root.ownerDocument.activeElement === fieldIn(root)

  const show = (value: number, grip: Grip): void => {
    const next = settle(value, options.scale())
    if (next === grip.shown) return
    grip.shown = next
    options.onInput(next)
  }

  const pull = (over: number, grip: Grip): void => {
    const reach = bandStretch(Math.abs(over), Math.min(grip.height, grip.width * STRETCH_SHARE))
    writeInstance(root, { '--ts-i-stretch': reach / grip.width })
    root.toggleAttribute('data-over', over !== 0)
    if (over !== 0) root.setAttribute('data-wall', over * grip.way > 0 ? 'right' : 'left')
  }

  const spring = (): void => {
    if (!root.hasAttribute('data-over')) return
    const { choice } = readMotion(root)
    const style = getComputedStyle(root)
    const { scale } = style
    const easing = style.getPropertyValue('--ts-motion-ease-elastic')
    writeInstance(root, { '--ts-i-stretch': 0 })
    root.removeAttribute('data-over')
    if (choice > 0) flight = root.animate([{ scale }, {}], { duration: choice, easing })
  }

  const release = (): void => {
    const grip = held
    if (!grip) return
    held = undefined
    grip.listening.abort()
    if (root.hasPointerCapture(grip.pointer)) root.releasePointerCapture(grip.pointer)
    fieldIn(root)?.parentElement?.removeAttribute(PRESSING)
    spring()
    if (grip.shown !== grip.from) options.onCommit(grip.shown)
  }

  const cancel = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !held) return
    event.preventDefault()
    event.stopPropagation()
    if (held.shown !== held.from) options.onInput(held.from)
    held.shown = held.from
    release()
  }

  const end = (event: PointerEvent): void => {
    if (event.pointerId === held?.pointer) release()
  }

  const move = (event: PointerEvent): void => {
    if (!held || event.pointerId !== held.pointer) return
    if (event.buttons === NO_BUTTONS) {
      release()
      return
    }
    if (!held.moved) {
      if (Math.abs(event.clientX - held.x) <= TAP_SLOP) return
      held.moved = true
      held.x = event.clientX
      fieldIn(root)?.parentElement?.setAttribute(PRESSING, '')
      return
    }
    const scale = options.scale()
    const pace = perPixel(scale, held.width, event.shiftKey)
    held.wanted += held.way * (event.clientX - held.x) * pace
    held.x = event.clientX
    pull((held.wanted - within(held.wanted, scale)) / pace, held)
    show(held.wanted, held)
  }

  const up = (event: PointerEvent): void => {
    if (!held || event.pointerId !== held.pointer) return
    const tapped = !held.moved
    release()
    if (!tapped) return
    const input = fieldIn(root)
    input?.focus({ preventScroll: true })
    input?.select()
  }

  const down = (event: PointerEvent): void => {
    end(event)
    if (event.button !== PRIMARY_BUTTON || held || hold.start(event) || editing() || isLocked(root)) return
    flight?.cancel()
    const { width, height } = root.getBoundingClientRect()
    const from = options.value()
    const listening = new AbortController()
    held = { pointer: event.pointerId, from, way: root.matches(RTL) ? -1 : 1, width, height, listening, x: event.clientX, wanted: from, shown: from, moved: false }
    const everywhere = { capture: true, signal: listening.signal }
    const { ownerDocument: page } = root
    page.addEventListener('pointermove', move, everywhere)
    page.addEventListener('pointerup', up, everywhere)
    page.addEventListener('pointercancel', end, everywhere)
    page.addEventListener('keydown', cancel, everywhere)
    root.setPointerCapture(event.pointerId)
  }

  const keepFocus = (event: MouseEvent): void => {
    if (event.button === PRIMARY_BUTTON && (stepAt(event.target) !== null || !editing())) event.preventDefault()
  }

  root.addEventListener('pointerdown', down)
  root.addEventListener('mousedown', keepFocus)

  return () => {
    hold.stop()
    release()
    root.removeEventListener('pointerdown', down)
    root.removeEventListener('mousedown', keepFocus)
  }
}
