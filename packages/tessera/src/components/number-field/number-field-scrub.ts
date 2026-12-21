import { writeInstance } from '../../parts/instance'
import { bandStretch, numberIn, TAP_SLOP } from '../../parts/range'
import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Scale = {
  readonly min: number | undefined
  readonly max: number | undefined
  readonly step: number
  readonly filled: boolean
}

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
  x: number
  wanted: number
  shown: number
  moved: boolean
}

// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const SHIFT_FACTOR = 10
const HOLD_DELAY = 400
const HOLD_PACE = 60
const STRETCH_SHARE = 0.175
const LEAST_LETTERS = 4
const LETTERS_WITHOUT_RANGE = 5
const SPACED_UNIT = /^[\p{L}\p{Sc}]/u
const FIELD = "[data-slot='input']"
const STEP = "[data-slot='step']"
const LOCKED = ':disabled, [readonly]'
const SPENT = "[aria-disabled='true']"
const RTL = ':dir(rtl)'
const PRESSING = 'data-pressing'

// ── Values ────────────────────────────────────────────────────────────────────

function decimalsOf(step: number): number {
  const [, decimals = ''] = String(step).split('.')
  return decimals.length
}

function within(value: number, { min, max }: Scale): number {
  return Math.min(max ?? Number.POSITIVE_INFINITY, Math.max(min ?? Number.NEGATIVE_INFINITY, value))
}

export function settle(value: number, scale: Scale): number {
  const origin = scale.min ?? 0
  const stop = Math.round((within(value, scale) - origin) / scale.step)
  return Number(within(origin + stop * scale.step, scale).toFixed(decimalsOf(scale.step)))
}

export function textOf(value: number, { step }: Scale): string {
  return value.toFixed(decimalsOf(step))
}

export function isSpaced(unit: string): boolean {
  return SPACED_UNIT.test(unit)
}

export function spokenText(shown: string, unit: string | undefined): string {
  if (unit === undefined) return shown
  return isSpaced(unit) ? `${shown} ${unit}` : `${shown}${unit}`
}

export function typedValue(text: string, scale: Scale): number | null {
  const typed = numberIn(text)
  return typed === null ? null : settle(typed, scale)
}

export function keySteps(key: string, shift: boolean): number {
  if (key === 'ArrowUp') return shift ? SHIFT_FACTOR : 1
  if (key === 'ArrowDown') return shift ? -SHIFT_FACTOR : -1
  if (key === 'PageUp') return SHIFT_FACTOR
  return key === 'PageDown' ? -SHIFT_FACTOR : 0
}

export function shareOf(value: number, { min, max }: Scale): number {
  if (min === undefined || max === undefined || max <= min) return 0
  return Math.min(1, Math.max(0, (value - min) / (max - min)))
}

export function lettersOf(shown: string, scale: Scale, tight: boolean): number {
  const { min, max } = scale
  if (min === undefined || max === undefined) return Math.max(shown.length, LETTERS_WITHOUT_RANGE)
  return Math.max(textOf(min, scale).length, textOf(max, scale).length, tight ? 1 : LEAST_LETTERS)
}

function perPixel({ min, max, step, filled }: Scale, width: number, shift: boolean): number {
  const spread = min === undefined || max === undefined ? Number.POSITIVE_INFINITY : (max - min) / width
  return filled ? spread : Math.min(step, spread) * (shift ? SHIFT_FACTOR : 1)
}

// ── Hold ──────────────────────────────────────────────────────────────────────

function connectHold(root: HTMLElement, { onHold, onStep, onStepped }: ScrubOptions): { start: (event: PointerEvent) => boolean; stop: () => void } {
  let timer: ReturnType<typeof setTimeout> | undefined
  let button: HTMLElement | undefined
  let value = 0

  const stop = (): void => {
    if (!button) return
    clearTimeout(timer)
    button.removeEventListener('pointerleave', stop)
    root.ownerDocument.removeEventListener('pointerup', stop)
    root.ownerDocument.removeEventListener('pointercancel', stop)
    button = undefined
    onStepped(value)
  }

  const repeat = (steps: number, wait: number): void => {
    if (button?.matches(SPENT)) return
    value = onStep(steps)
    timer = setTimeout(() => repeat(steps, HOLD_PACE), wait)
  }

  const start = (event: PointerEvent): boolean => {
    const pressed = event.target instanceof Element ? event.target.closest<HTMLElement>(STEP) : null
    if (!pressed) return false
    stop()
    if (pressed.matches(SPENT) || root.querySelector(FIELD)?.matches(LOCKED)) return true
    button = pressed
    button.addEventListener('pointerleave', stop)
    root.ownerDocument.addEventListener('pointerup', stop)
    root.ownerDocument.addEventListener('pointercancel', stop)
    onHold()
    repeat(Number(pressed.dataset.step) * (event.shiftKey ? SHIFT_FACTOR : 1), HOLD_DELAY)
    return true
  }

  return { start, stop }
}

// ── Scrub ─────────────────────────────────────────────────────────────────────

export function connectScrub(root: HTMLElement, options: ScrubOptions): () => void {
  const hold = connectHold(root, options)
  let held: Grip | undefined

  const field = (): HTMLInputElement | null => root.querySelector<HTMLInputElement>(FIELD)

  const editing = (): boolean => root.ownerDocument.activeElement === field()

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
    if (choice > 0) root.animate([{ scale }, {}], { duration: choice, easing })
  }

  const release = (): void => {
    const grip = held
    if (!grip) return
    held = undefined
    root.removeEventListener('pointermove', move)
    root.removeEventListener('pointerup', up)
    root.removeEventListener('pointercancel', release)
    root.ownerDocument.removeEventListener('keydown', cancel, { capture: true })
    if (root.hasPointerCapture(grip.pointer)) root.releasePointerCapture(grip.pointer)
    field()?.parentElement?.removeAttribute(PRESSING)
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

  const move = (event: PointerEvent): void => {
    if (!held || event.pointerId !== held.pointer) return
    if (!held.moved) {
      if (Math.abs(event.clientX - held.x) <= TAP_SLOP) return
      held.moved = true
      held.x = event.clientX
      field()?.parentElement?.setAttribute(PRESSING, '')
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
    const input = field()
    input?.focus({ preventScroll: true })
    input?.select()
  }

  const down = (event: PointerEvent): void => {
    if (event.button !== PRIMARY_BUTTON || held || hold.start(event) || editing() || field()?.matches(LOCKED)) return
    const { width, height } = root.getBoundingClientRect()
    const from = options.value()
    held = { pointer: event.pointerId, from, way: root.matches(RTL) ? -1 : 1, width, height, x: event.clientX, wanted: from, shown: from, moved: false }
    root.setPointerCapture(event.pointerId)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerup', up)
    root.addEventListener('pointercancel', release)
    root.ownerDocument.addEventListener('keydown', cancel, { capture: true })
  }

  const keepFocus = (event: MouseEvent): void => {
    const stepping = event.target instanceof Element && event.target.closest(STEP) !== null
    if (event.button === PRIMARY_BUTTON && (stepping || !editing())) event.preventDefault()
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
