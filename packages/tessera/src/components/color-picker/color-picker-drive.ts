import { writeInstance } from '../../parts/instance'
import { bandStretch, TAP_SLOP } from '../../parts/range'
import { sampleTimes, springTo, type Edge, type Spring } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'
import { unit, type Shade } from './color-picker-color'
import { levelOf, paintOf, shadeAt, spokenLevel, spotAfter, spotOf, type PadKind, type PickedStore, type ShadeNames, type Spot } from './color-picker-model'

// ── Types ─────────────────────────────────────────────────────────────────────

export type PadOptions = {
  readonly kind: PadKind
  readonly store: PickedStore
  names(): ShadeNames
  onInput(shade: Shade): void
  onCommit(): void
}

type Point = { readonly x: Edge; readonly y: Edge }

type Flight = { readonly x: Spring; readonly y: Spring; readonly duration: number; readonly animation: Animation }

type Held = {
  readonly box: DOMRect
  readonly sign: number
  readonly grip: Spot
  readonly down: Spot
  readonly landing: number
  readonly before: string
  seeking: boolean
  tapped: boolean
}

type EyeDropperWindow = { readonly EyeDropper: new () => { open(): Promise<{ readonly sRGBHex: string }> } }

// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const PERCENT = 100
const NEAR = 1e-6
const LANE = "[data-slot='lane']"
const THUMB = "[data-slot='thumb']"
const RING = "[data-slot='ring']"
const DISABLED = "[aria-disabled='true']"
const RTL = ':dir(rtl)'
const HELD_STATES = ['data-dragging', 'data-moving', 'data-over']

// ── Pads ──────────────────────────────────────────────────────────────────────

function still({ x, y }: Spot): Point {
  return { x: { at: x, velocity: 0 }, y: { at: y, velocity: 0 } }
}

function inside({ x, y }: Spot): Spot {
  return { x: unit(x), y: unit(y) }
}

function near(a: Spot, b: Spot): boolean {
  return Math.abs(a.x - b.x) < NEAR && Math.abs(a.y - b.y) < NEAR
}

function elapsedOf(animation: Animation | undefined): number {
  const time = animation?.currentTime
  return typeof time === 'number' ? time : Number.POSITIVE_INFINITY
}

export function connectPad(root: HTMLElement, { kind, store, names, onInput, onCommit }: PadOptions): () => void {
  const lane = root.querySelector<HTMLElement>(LANE)
  const thumb = root.querySelector<HTMLElement>(THUMB)
  const ring = root.querySelector<HTMLElement>(RING)
  if (!lane || !thumb || !ring) throw new Error('connectPad needs a lane with a thumb and its ring')
  const flat = kind !== 'area'
  let shown = spotOf(kind, store.get().shade)
  let spoken: string | undefined
  let flight: Flight | undefined
  let held: Held | undefined

  const point = (): Point => {
    const elapsed = elapsedOf(flight?.animation)
    return flight && elapsed < flight.duration ? { x: flight.x(elapsed), y: flight.y(elapsed) } : still(shown)
  }

  const halt = (): void => {
    flight?.animation.cancel()
    flight = undefined
  }

  const write = (spot: Spot): void => {
    shown = spot
    writeInstance(thumb, { '--ts-i-start': spot.x, '--ts-i-value': spot.y })
  }

  const fly = (to: Spot, duration: number, damping: number): void => {
    const from = point()
    halt()
    write(to)
    if (duration <= 0) return
    const x = springTo(from.x, to.x, duration, damping)
    const y = springTo(from.y, to.y, duration, damping)
    const frames = sampleTimes(duration).map((offset) => {
      const time = offset * duration
      return { offset, translate: `${unit(x(time).at) * PERCENT}% ${unit(y(time).at) * PERCENT}%` }
    })
    flight = { x, y, duration, animation: thumb.animate(frames, { duration, easing: 'linear' }) }
  }

  const paint = (): void => {
    const { shade } = store.get()
    const color = paintOf(kind, shade)
    const words = spokenLevel(kind, shade, names())
    writeInstance(root, { '--ts-i-color': color })
    if (words === spoken) return
    spoken = words
    root.setAttribute('aria-valuenow', String(levelOf(kind, shade)))
    root.setAttribute('aria-valuetext', words)
  }

  const show = (): void => {
    paint()
    const spot = spotOf(kind, store.get().shade)
    if (held || near(spot, shown)) return
    const { slide } = readMotion(root)
    fly(spot, slide.lead, slide.damping)
  }

  const take = (spot: Spot): void => {
    const { shade } = store.get()
    if (!near(spot, spotOf(kind, shade))) onInput(shadeAt(kind, spot, shade))
  }

  const pull = (over: number, { box }: Held): void => {
    const rect = root.getBoundingClientRect()
    writeInstance(root, { '--ts-i-stretch': bandStretch(Math.abs(over) * box.width, rect.height) / rect.width })
    root.toggleAttribute('data-over', over !== 0)
    if (over !== 0) root.setAttribute('data-wall', over > 0 ? 'end' : 'start')
  }

  const spotUnder = ({ x, y }: Spot, { box, sign, grip }: Held): Spot => ({
    x: (sign * (x - grip.x - (sign > 0 ? box.left : box.right))) / box.width,
    y: flat ? 0 : (y - grip.y - box.top) / box.height,
  })

  const drag = (pointer: Spot, now: number, grip: Held): void => {
    const wanted = spotUnder(pointer, grip)
    const spot = inside(wanted)
    const left = grip.landing - now
    if (flat) pull(wanted.x - spot.x, grip)
    if (grip.seeking && left > 0) fly(spot, left, 1)
    else {
      grip.seeking = false
      halt()
      write(spot)
      root.setAttribute('data-moving', '')
    }
    take(spot)
  }

  const move = (event: PointerEvent): void => {
    if (!held) return
    const pointer = { x: event.clientX, y: event.clientY }
    if (Math.hypot(pointer.x - held.down.x, pointer.y - held.down.y) > TAP_SLOP) held.tapped = false
    if (!held.tapped) drag(pointer, event.timeStamp, held)
  }

  const up = (): void => {
    const grip = held
    if (!grip) return
    root.removeEventListener('pointermove', move)
    root.removeEventListener('pointerup', up)
    root.removeEventListener('pointercancel', up)
    held = undefined
    if (grip.tapped) take(inside(spotUnder(grip.down, { ...grip, grip: { x: 0, y: 0 } })))
    const { choice } = readMotion(root)
    const style = root.hasAttribute('data-over') && choice > 0 ? getComputedStyle(root) : undefined
    const scale = style?.scale
    writeInstance(root, { '--ts-i-stretch': 0 })
    if (style && scale) root.animate([{ scale }, {}], { duration: choice, easing: style.getPropertyValue('--ts-motion-ease-elastic') })
    for (const state of HELD_STATES) root.removeAttribute(state)
    if (store.get().text !== grip.before) onCommit()
  }

  const down = (event: PointerEvent): void => {
    if (event.button !== PRIMARY_BUTTON || held || root.matches(DISABLED)) return
    const dot = ring.getBoundingClientRect()
    const away = { x: event.clientX - dot.left - dot.width / 2, y: flat ? 0 : event.clientY - dot.top - dot.height / 2 }
    const grabbed = Math.hypot(away.x, away.y) <= dot.width / 2
    const { slide } = readMotion(root)
    if (grabbed && flight) {
      const { x, y } = point()
      halt()
      write(inside({ x: x.at, y: y.at }))
    }
    held = {
      box: lane.getBoundingClientRect(),
      sign: root.matches(RTL) ? -1 : 1,
      grip: grabbed ? away : { x: 0, y: 0 },
      down: { x: event.clientX, y: event.clientY },
      landing: event.timeStamp + slide.lead,
      before: store.get().text,
      seeking: !grabbed,
      tapped: grabbed,
    }
    root.setPointerCapture(event.pointerId)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerup', up)
    root.addEventListener('pointercancel', up)
    root.setAttribute('data-dragging', '')
    if (!grabbed) drag(held.down, event.timeStamp, held)
  }

  const key = (event: KeyboardEvent): void => {
    if (held || event.altKey || event.ctrlKey || event.metaKey || root.matches(DISABLED)) return
    const spot = spotAfter(kind, spotOf(kind, store.get().shade), event, root.matches(RTL))
    if (!spot) return
    event.preventDefault()
    const before = store.get().text
    take(spot)
    if (store.get().text !== before) onCommit()
  }

  paint()
  root.addEventListener('pointerdown', down)
  root.addEventListener('keydown', key)
  const leave = store.subscribe(show)

  return () => {
    up()
    halt()
    leave()
    root.removeEventListener('pointerdown', down)
    root.removeEventListener('keydown', key)
  }
}

// ── Screen ────────────────────────────────────────────────────────────────────

function hasEyeDropper(view: object): view is EyeDropperWindow {
  return 'EyeDropper' in view && typeof view.EyeDropper === 'function'
}

export function canPickFromScreen(): boolean {
  return hasEyeDropper(window)
}

export async function pickFromScreen(): Promise<string | null> {
  if (!hasEyeDropper(window)) return null
  try {
    const { sRGBHex } = await new window.EyeDropper().open()
    return sRGBHex
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return null
    throw error
  }
}
