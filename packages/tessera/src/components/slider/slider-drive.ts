import { writeInstance } from '../../parts/instance'
import { bandStretch, fractionOf, isStepped, keyStop, stopsOf, TAP_SLOP, trailingStop, valueOfStop, type Range } from '../../parts/range'
import { sampleTimes, springTo, type Edge, type Spring } from '../../sliding/edges'
import { readMotion, type Motion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

export type SliderOptions = {
  range(): Range
  values(): readonly number[]
  text(value: number): string
  onInput(values: readonly number[]): void
  onCommit(values: readonly number[]): void
}

export type SliderDrive = { show(): void; place(): void; width(): number; disconnect(): void }

export type ScrubOptions = {
  width(): number
  fraction(): number
  onScrub(fraction: number): void
  onCommit(): void
}

type SliderParts = {
  readonly root: HTMLElement
  readonly lane: HTMLElement
  readonly bar: HTMLElement
  readonly caps: readonly HTMLElement[]
  readonly grips: readonly HTMLElement[]
}

type Places = { readonly grips: readonly Edge[]; readonly fill: readonly [Edge, Edge] }

type Course = {
  readonly grips: readonly Spring[]
  readonly fill: readonly [Spring, Spring]
  readonly duration: number
  readonly animations: readonly Animation[]
}

type Pace = { readonly grip: number; readonly fill: number; readonly damping: number }

type Held = {
  readonly index: number
  readonly origin: number
  readonly width: number
  readonly span: number
  readonly height: number
  readonly sign: number
  readonly offset: number
  readonly downAt: number
  readonly downX: number
  readonly before: readonly number[]
  readonly motion: Motion
  seeking: boolean
  tapped: boolean
  stop: number | null
}

type Limits = readonly [from: number, to: number]

// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const LANE = 100
const STILL = 0.05
const DISABLED = "[aria-disabled='true']"
const RTL = ':dir(rtl)'
const FILL = "[data-variant='fill'] > [data-slot='lane']"
const GRIP = "[data-variant='grip'] > [data-slot='lane'] > [data-slot='grip']"
const START: Edge = { at: 0, velocity: 0 }

// ── Swaps ─────────────────────────────────────────────────────────────────────

export function swapText(label: HTMLElement, leaving: boolean): void {
  const motion = readMotion(label)
  if (motion.choice <= 0) return
  const faded: Keyframe = { opacity: 0, filter: getComputedStyle(label).getPropertyValue('--ts-motion-swap-blur') }
  label.animate(leaving ? [{}, faded] : [faded, {}], { duration: motion.choice, easing: motion.ease, fill: leaving ? 'forwards' : 'none' })
}

// ── Values ────────────────────────────────────────────────────────────────────

export function scrubValue(host: HTMLElement, options: ScrubOptions): () => void {
  const field = host.querySelector<HTMLInputElement>("[data-slot='input']")
  let grip: { readonly x: number; readonly from: number; readonly way: number; readonly width: number } | null = null
  let moved = false

  const move = (event: PointerEvent): void => {
    if (!grip) return
    const way = event.clientX - grip.x
    if (!moved && Math.abs(way) <= TAP_SLOP) return
    moved = true
    options.onScrub(unit(grip.from + (grip.way * way) / grip.width))
  }
  const up = (): void => {
    if (!grip) return
    grip = null
    if (moved) options.onCommit()
    else field?.focus()
  }
  const down = (event: PointerEvent): void => {
    const width = options.width()
    if (event.button !== PRIMARY_BUTTON || !field || field.disabled || width === 0 || host.ownerDocument.activeElement === field) return
    event.preventDefault()
    moved = false
    grip = { x: event.clientX, from: options.fraction(), way: host.matches(RTL) ? -1 : 1, width }
    host.setPointerCapture(event.pointerId)
  }

  host.addEventListener('pointerdown', down)
  host.addEventListener('pointermove', move)
  host.addEventListener('pointerup', up)
  host.addEventListener('pointercancel', up)
  return () => {
    host.removeEventListener('pointerdown', down)
    host.removeEventListener('pointermove', move)
    host.removeEventListener('pointerup', up)
    host.removeEventListener('pointercancel', up)
  }
}

// ── Parts ─────────────────────────────────────────────────────────────────────

function partsOf(root: HTMLElement): SliderParts {
  const lane = root.querySelector<HTMLElement>(FILL)
  const caps = [...(lane?.querySelectorAll<HTMLElement>("[data-slot='cap']") ?? [])]
  const bar = lane?.querySelector<HTMLElement>("[data-slot='bar']")
  const grips = [...root.querySelectorAll<HTMLElement>(GRIP)]
  if (!lane || !bar || grips.length === 0 || caps.length !== grips.length) throw new Error('driveSlider needs a lane, a bar and one cap for every grip')
  return { root, lane, bar, caps, grips }
}

function unit(fraction: number): number {
  return Math.min(1, Math.max(0, fraction))
}

function still(at: number): Edge {
  return { at, velocity: 0 }
}

function elapsedOf(animation: Animation | undefined): number {
  const time = animation?.currentTime
  return typeof time === 'number' ? time : Number.POSITIVE_INFINITY
}

function placesOf(fractions: readonly number[]): Places {
  const [low = 0, high] = fractions
  return { grips: fractions.map(still), fill: high === undefined ? [START, still(low)] : [still(low), still(high)] }
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function driveSlider(root: HTMLElement, options: SliderOptions): SliderDrive {
  const parts = partsOf(root)
  const { lane, bar, caps, grips } = parts
  const single = grips.length === 1
  let shown = options.values().map((value) => fractionOf(value, options.range()))
  let course: Course | undefined
  let held: Held | undefined

  const way = (): number => (root.matches(RTL) ? -1 : 1)

  const flying = (): boolean => course !== undefined && elapsedOf(course.animations[0]) < course.duration

  const places = (): Places => {
    if (!course || !flying()) return placesOf(shown)
    const elapsed = elapsedOf(course.animations[0])
    return { grips: course.grips.map((spring) => spring(elapsed)), fill: [course.fill[0](elapsed), course.fill[1](elapsed)] }
  }

  const halt = (): void => {
    course?.animations.forEach((animation) => animation.cancel())
    course = undefined
  }


  const write = (fractions: readonly number[]): void => {
    shown = [...fractions]
    const { fill } = placesOf(shown)
    const [start, end] = [fill[0].at, fill[1].at]
    for (const pieces of [grips, caps]) pieces.forEach((piece, index) => writeInstance(piece, { '--ts-i-value': shown[index] ?? 0 }))
    writeInstance(bar, { '--ts-i-start': start, '--ts-i-value': end - start })
  }

  const fly = (to: readonly number[], pace: Pace): void => {
    const from = places()
    halt()
    write(to)
    if (pace.fill <= 0) return
    const target = placesOf(to)
    const spring = (edge: Edge, goal: Edge, settle: number): Spring => springTo(edge, goal.at, settle, pace.damping)
    const springs = {
      grips: target.grips.map((goal, index) => spring(from.grips[index] ?? goal, goal, pace.grip)),
      fill: [spring(from.fill[0], target.fill[0], pace.fill), spring(from.fill[1], target.fill[1], pace.fill)] as const,
    }
    const duration = Math.max(pace.grip, pace.fill)
    const at = (fraction: number): string => `${unit(fraction) * LANE}cqi 0`
    const frames = (frame: (elapsed: number) => Keyframe): Keyframe[] => sampleTimes(duration).map((offset) => ({ offset, ...frame(offset * duration) }))
    const timing: KeyframeAnimationOptions = { duration, easing: 'linear' }
    const edges = single ? [springs.fill[1]] : springs.fill
    const animations = [
      ...caps.map((cap, index) => cap.animate(frames((time) => ({ translate: at(edges[index]?.(time).at ?? 0) })), timing)),
      bar.animate(
        frames((time) => {
          const [start, end] = [unit(springs.fill[0](time).at), unit(springs.fill[1](time).at)]
          return { translate: at(start), scale: `${Math.max(0, end - start)} 1` }
        }),
        timing,
      ),
      ...grips.map((grip, index) => grip.animate(frames((time) => ({ translate: at(springs.grips[index]?.(time).at ?? 0) })), timing)),
    ]
    const now = document.timeline.currentTime
    if (typeof now === 'number') animations.forEach((animation) => (animation.startTime = now))
    course = { ...springs, duration, animations }
  }

  const paceOf = ({ slide, fill }: Motion, left = Number.POSITIVE_INFINITY): Pace => ({
    grip: Math.min(slide.lead, left),
    fill: Math.min(fill, left),
    damping: slide.damping,
  })

  const announce = (values: readonly number[]): void => {
    const hosts = single ? [root] : grips
    hosts.forEach((host, index) => {
      const value = values[index]
      if (value === undefined) return
      host.setAttribute('aria-valuenow', String(value))
      host.setAttribute('aria-valuetext', options.text(value))
    })
  }

  const withValue = (index: number, value: number): readonly number[] => options.values().map((current, at) => (at === index ? value : current))

  const settle = (index: number, stop: number): void => {
    const next = valueOfStop(stop, options.range())
    if (next === options.values()[index]) return
    const values = withValue(index, next)
    announce(values)
    options.onInput(values)
  }

  const limits = (index: number): Limits => {
    const range = options.range()
    const [low = range.min, high = range.max] = options.values()
    if (single) return [0, 1]
    return index === 0 ? [0, fractionOf(high, range)] : [fractionOf(low, range), 1]
  }

  const withFraction = (index: number, fraction: number): number[] => shown.map((current, at) => (at === index ? fraction : current))

  const pull = (over: number, { height, span }: Held): void => {
    writeInstance(root, { '--ts-i-stretch': bandStretch(Math.abs(over), height) / span })
    root.toggleAttribute('data-over', over !== 0)
    if (over !== 0) root.setAttribute('data-wall', over > 0 ? 'end' : 'start')
  }

  const drag = (x: number, now: number, grip: Held): void => {
    const range = options.range()
    const stops = stopsOf(range)
    const raw = (grip.sign * (x - grip.offset - grip.origin)) / grip.width
    pull((raw - unit(raw)) * grip.width, grip)
    const [from, to] = limits(grip.index)
    const fraction = Math.min(to, Math.max(from, raw))
    if (isStepped(range)) {
      grip.stop = trailingStop(grip.stop, fraction * stops)
      if (grip.stop / stops !== shown[grip.index]) fly(withFraction(grip.index, grip.stop / stops), paceOf(grip.motion))
      settle(grip.index, grip.stop)
      return
    }
    const left = grip.downAt + grip.motion.fill - now
    if (grip.seeking && left > 0) {
      if (fraction !== shown[grip.index]) fly(withFraction(grip.index, fraction), paceOf(grip.motion, left))
    } else if (flying() || Math.abs(fraction - (shown[grip.index] ?? 0)) * grip.width > STILL) {
      grip.seeking = false
      halt()
      write(withFraction(grip.index, fraction))
      root.setAttribute('data-moving', '')
    }
    settle(grip.index, Math.round(fraction * stops))
  }

  const move = (event: PointerEvent): void => {
    if (!held) return
    if (Math.abs(event.clientX - held.downX) > TAP_SLOP) held.tapped = false
    drag(event.clientX, event.timeStamp, held)
  }

  const up = (): void => {
    const grip = held
    if (!grip) return
    held = undefined
    root.removeEventListener('pointermove', move)
    root.removeEventListener('pointerup', up)
    root.removeEventListener('pointercancel', up)
    const range = options.range()
    if (grip.tapped) {
      const stops = stopsOf(range)
      const [from, to] = limits(grip.index)
      const stop = Math.round(Math.min(to, Math.max(from, (grip.sign * (grip.downX - grip.origin)) / grip.width)) * stops)
      settle(grip.index, stop)
      fly(withFraction(grip.index, stop / stops), paceOf(grip.motion))
    } else if (!isStepped(range) && !flying()) write(options.values().map((value) => fractionOf(value, range)))
    const style = root.hasAttribute('data-over') && grip.motion.choice > 0 ? getComputedStyle(root) : undefined
    const scale = style?.scale
    writeInstance(root, { '--ts-i-stretch': 0 })
    if (style && scale) root.animate([{ scale }, {}], { duration: grip.motion.choice, easing: style.getPropertyValue('--ts-motion-ease-elastic') })
    for (const state of ['data-dragging', 'data-moving', 'data-over']) root.removeAttribute(state)
    grips[grip.index]?.removeAttribute('data-held')
    if (options.values().some((value, index) => value !== grip.before[index])) options.onCommit(options.values())
  }

  const down = (event: PointerEvent): void => {
    if (event.button !== PRIMARY_BUTTON || root.matches(DISABLED)) return
    const track = lane.getBoundingClientRect()
    const boxes = grips.map((grip) => grip.getBoundingClientRect())
    const centres = boxes.map((box) => box.left + box.width / 2)
    const sign = way()
    const range = options.range()
    const distances = centres.map((centre) => Math.abs(event.clientX - centre))
    const nearest = distances.indexOf(Math.min(...distances))
    const index = !single && distances[0] === distances[1] ? (sign * (event.clientX - (centres[0] ?? 0)) > 0 ? 1 : 0) : nearest
    const centre = centres[index] ?? 0
    const onGrip = (distances[index] ?? 0) <= (boxes[index]?.width ?? 0) / 2
    const motion = readMotion(root)
    if (onGrip && !isStepped(range)) {
      const now = places().grips.map(({ at }) => unit(at))
      halt()
      write(now)
    }
    held = {
      index,
      origin: centre - sign * (places().grips[index]?.at ?? 0) * track.width,
      width: track.width,
      span: root.getBoundingClientRect().width,
      height: track.height,
      sign,
      offset: onGrip ? event.clientX - centre : 0,
      downAt: event.timeStamp,
      downX: event.clientX,
      before: options.values(),
      motion,
      seeking: !onGrip,
      tapped: onGrip,
      stop: onGrip ? Math.round((shown[index] ?? 0) * stopsOf(range)) : null,
    }
    root.setPointerCapture(event.pointerId)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerup', up)
    root.addEventListener('pointercancel', up)
    root.setAttribute('data-dragging', '')
    grips[index]?.setAttribute('data-held', '')
    if (!single) grips[index]?.focus({ preventScroll: true })
    if (!onGrip) drag(event.clientX, event.timeStamp, held)
  }

  const key = (event: KeyboardEvent): void => {
    if (held || event.altKey || event.ctrlKey || event.metaKey || root.matches(DISABLED)) return
    const index = single ? 0 : grips.findIndex((grip) => grip === event.target)
    const value = options.values()[index]
    if (value === undefined) return
    const range = options.range()
    const stops = stopsOf(range)
    const current = Math.round(fractionOf(value, range) * stops)
    const wanted = keyStop(event.key, current, stops, root.matches(RTL))
    if (wanted === undefined) return
    event.preventDefault()
    const [from, to] = limits(index)
    const stop = Math.min(Math.round(to * stops), Math.max(Math.round(from * stops), wanted))
    if (stop === current) return
    settle(index, stop)
    fly(withFraction(index, stop / stops), paceOf(readMotion(root)))
    options.onCommit(options.values())
  }


  root.addEventListener('pointerdown', down)
  root.addEventListener('keydown', key)

  return {
    show() {
      if (held) return
      const values = options.values()
      const fractions = values.map((value) => fractionOf(value, options.range()))
      announce(values)
      if (fractions.every((fraction, index) => fraction === shown[index])) return
      fly(fractions, paceOf(readMotion(root)))
    },
    place() {
      if (held) return
      const values = options.values()
      announce(values)
      halt()
      write(values.map((value) => fractionOf(value, options.range())))
    },
    width: () => lane.getBoundingClientRect().width,
    disconnect() {
      up()
      halt()
      root.removeEventListener('pointerdown', down)
      root.removeEventListener('keydown', key)
    },
  }
}
