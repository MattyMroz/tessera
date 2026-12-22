'use client'

import { useLayoutEffect, useRef, useState, type RefCallback } from 'react'
import { writeInstance } from '../parts/instance'
import { THEME_CONFIG } from '../theme/theme'
import {
  footFrames,
  framesOf,
  gapAt,
  legAt,
  legFrames,
  planFlight,
  restingOn,
  SETTLED,
  spareOf,
  within,
  type Box,
  type Corner,
  type PillFlight,
  type ScreenAxis,
  type Side,
  type Walls,
} from './edges'
import { readMotion } from './motion'
import { inside, measureBox, pickTarget, place, stickyHover, wallsOf, warm, type PillPlace } from './targets'

// ── Types ─────────────────────────────────────────────────────────────────────

export type PillOptions = {
  readonly axis: ScreenAxis
  readonly items: string
  readonly hover?: boolean
  readonly focus?: boolean
  readonly follow?: boolean
  readonly placed?: boolean
}

export type PillSelect = (active: HTMLElement | null, under: HTMLElement | null, off?: boolean) => void

export type PillParts = {
  readonly container: RefCallback<HTMLElement>
  readonly pill: RefCallback<HTMLElement>
  readonly select: PillSelect
}

type Foot = { readonly side: Side; readonly cap: HTMLElement; readonly leg: HTMLElement; readonly arc: HTMLElement }

type Pieces = { readonly frame: HTMLElement; readonly fill: HTMLElement; readonly feet: readonly Foot[] }

type Ground = { readonly sheet: Walls; readonly corner: Corner }

type PillSettings = Required<PillOptions> & { readonly container: HTMLElement; readonly pill: HTMLElement }

type PillControl = {
  select(active: HTMLElement | null, under: HTMLElement | null, off: boolean): void
  disconnect(): void
}

type Running = { readonly flight: PillFlight; readonly animations: readonly Animation[] }

type Selection = { readonly active: HTMLElement | null; readonly under: HTMLElement | null; readonly off: boolean }

// ── Pieces ────────────────────────────────────────────────────────────────────

const FRAME = "[data-slot='frame']"
const FILL = "[data-slot='fill']"
const FOOT = "[data-slot='foot']"
const LEG = "[data-slot='leg']"
const ARC = "[data-slot='arc']"
const FLUSH = { start: 'data-flush-left', end: 'data-flush-right' } as const satisfies Record<Side, string>
const HIDDEN = 'data-hidden'
const RTL = ':dir(rtl)'
const PRESSING = 'data-pressing'
const NOTHING: Selection = { active: null, under: null, off: false }
const NO_ROOM: Box = { x: 0, y: 0, width: 0, height: 0 }

function footIn(cap: HTMLElement, side: Side): Foot {
  const leg = cap.querySelector<HTMLElement>(LEG)
  const arc = cap.querySelector<HTMLElement>(ARC)
  if (!leg || !arc) throw new Error('A foot needs a leg with an arc')
  return { side, cap, leg, arc }
}

function piecesIn(pill: HTMLElement): Pieces {
  const frame = pill.querySelector<HTMLElement>(FRAME)
  const fill = pill.querySelector<HTMLElement>(FILL)
  if (!frame || !fill) throw new Error('A pill needs a frame with a fill')
  return { frame, fill, feet: [...pill.querySelectorAll<HTMLElement>(FOOT)].map((cap, index) => footIn(cap, index === 0 ? 'start' : 'end')) }
}

function pulled(box: Box, container: HTMLElement): Box {
  const style = getComputedStyle(container)
  const amount = (name: string): number => Number.parseFloat(style.getPropertyValue(name)) || 0
  const pull = amount('--ts-size-thumb-stretch') * amount('--ts-motion-press-stretch')
  const backwards = box.x > container.clientWidth - box.x - box.width
  return { ...box, x: backwards ? box.x - pull : box.x, width: box.width + pull }
}

function enabled(items: string): string {
  return `:is(${items}):not(:disabled, [data-disabled], [aria-disabled='true'])`
}

function measureIn(target: HTMLElement, container: HTMLElement): Box {
  return measureBox(
    target.getBoundingClientRect(),
    container.getBoundingClientRect(),
    { width: container.offsetWidth, height: container.offsetHeight },
    { x: container.clientLeft - container.scrollLeft, y: container.clientTop - container.scrollTop },
  )
}

function groundUnder({ arc }: Foot, container: HTMLElement): Ground {
  const { x, width } = measureIn(container.parentElement ?? container, container)
  const style = getComputedStyle(arc)
  const radius = Number.parseFloat(style.height) || 0
  return { sheet: { start: x, end: x + width }, corner: { radius, line: Number.parseFloat(style.width) - radius || 0 } }
}

function frameTime(): number {
  const time = document.timeline.currentTime
  return typeof time === 'number' ? time : performance.now()
}

function elapsedOf(animation: Animation | undefined): number {
  const time = animation?.currentTime
  return typeof time === 'number' ? time : Number.POSITIVE_INFINITY
}

// ── Driver ────────────────────────────────────────────────────────────────────

function connectPill(settings: PillSettings): PillControl {
  const { container, pill, axis } = settings
  const pieces = piecesIn(pill)
  const chases = settings.hover || settings.follow
  const items = enabled(settings.items)
  let hovered: HTMLElement | null = null
  let focused: HTMLElement | null = null
  let chosen = NOTHING
  let state: PillPlace<HTMLElement> = { target: null, box: null, visible: false }
  let hiddenAt: number | null = null
  let fading = false
  let running: Running | undefined
  let pressed = false
  const resizes = new ResizeObserver(() => update())
  const presses = new MutationObserver(() => update())
  const observeCollection = (): void => {
    resizes.disconnect()
    resizes.observe(container)
    container.querySelectorAll(settings.items).forEach((item) => resizes.observe(item))
  }
  const mutations = new MutationObserver(observeCollection)
  mutations.observe(container, { childList: true, subtree: true })
  if (settings.placed) presses.observe(container, { attributes: true, attributeFilter: [PRESSING] })
  observeCollection()

  pill.setAttribute('data-axis', axis)
  pill.setAttribute('data-visible', 'false')

  const stop = (): void => {
    running?.animations.forEach((animation) => animation.cancel())
    running = undefined
  }

  const flying = (): boolean => running !== undefined && elapsedOf(running.animations[0]) < running.flight.duration

  const rest = (base: Box): void => {
    if (settings.placed) return
    pill.style.left = `${base.x}px`
    pill.style.top = `${base.y}px`
    writeInstance(pill, { '--ts-i-inline-size': `${base.width}px`, '--ts-i-block-size': `${base.height}px` })
  }

  const ground = (): Ground | undefined => (pieces.feet[0] ? groundUnder(pieces.feet[0], container) : undefined)

  const stand = (base: Box, under: Ground | undefined, landed: boolean): void => {
    if (!under) return
    const state = restingOn(base, axis)
    const { radius } = under.corner
    for (const { side, cap, leg, arc } of pieces.feet) {
      const gap = gapAt(state, side, under.sheet)
      const { drop, sink } = legAt(gap, under.corner)
      leg.style.translate = drop === 0 ? '' : `0 ${drop}px`
      arc.style.translate = sink === drop ? '' : `0 ${sink - drop}px`
      leg.style.width = landed && gap < radius ? `${radius + Math.max(0, gap)}px` : ''
      cap.toggleAttribute(HIDDEN, landed && gap < SETTLED)
      pill.toggleAttribute(FLUSH[side], landed && Math.abs(gap) < SETTLED)
    }
  }

  const fly = (box: Box, base: Box, before: Box, under: Ground | undefined): void => {
    const elapsed = elapsedOf(running?.animations[0])
    const from = running && elapsed < running.flight.duration ? running.flight.at(elapsed) : restingOn(before, axis)
    const { slide, followSlide } = readMotion(container)
    const mirrored = axis === 'x' && container.matches(RTL)
    const flight = planFlight({ axis, from, to: box, walls: wallsOf(container, getComputedStyle(container), axis), slide: chases ? followSlide : slide })
    stop()
    rest(base)
    stand(base, under, !flight)
    pill.toggleAttribute('data-mirrored', mirrored)
    if (!flight) return
    writeInstance(pill, { '--ts-i-spare': `${spareOf(flight, base)}px` })
    const frames = framesOf(flight, base, mirrored)
    const timing: KeyframeAnimationOptions = { duration: flight.duration, easing: 'linear' }
    const animations = [
      pieces.frame.animate(frames.frame, timing),
      pieces.fill.animate(frames.fill, timing),
      ...pieces.feet.flatMap(({ side, cap, leg, arc }) => {
        const steps = under && legFrames(flight, side, under.sheet, under.corner)
        return [cap.animate(footFrames(flight, base, side), timing), ...(steps ? [leg.animate(steps.leg, timing), arc.animate(steps.arc, timing)] : [])]
      }),
    ]
    const now = document.timeline.currentTime
    if (typeof now === 'number') animations.forEach((animation) => (animation.startTime = now))
    running = { flight, animations }
    if (under) animations[0]?.addEventListener('finish', () => stand(base, ground(), true))
  }

  const update = (): void => {
    pill.toggleAttribute('data-off', chosen.off)
    const target = chosen.off ? null : pickTarget({ hover: hovered, focus: focused, active: chosen.active }, chosen.under)
    const base = target ? measureIn(target, container) : null
    const pressing = settings.placed && container.hasAttribute(PRESSING)
    const box = base && pressing ? pulled(base, container) : base
    const returning = !state.visible && state.box !== null && target !== null && warm(hiddenAt, frameTime(), fading ? readMotion(container).hoverOut : 0)
    const placement = place(state, target, box, returning)
    const squeezed = pressing !== pressed
    const gone = state.target?.isConnected === false
    const under = target ? ground() : undefined
    pressed = pressing
    if (gone) stop()
    if (placement === 'stay') {
      if (base && !flying()) stand(base, under, true)
      return
    }
    if (placement === 'hide' || !target || !box || !base) {
      if (state.visible) {
        hiddenAt = frameTime()
        fading = pill.getAttribute('data-variant') === 'hover' && !chosen.off
      }
      pill.setAttribute('data-visible', 'false')
      for (const { side } of pieces.feet) pill.removeAttribute(FLUSH[side])
      state = { ...state, visible: false }
      if (gone) rest(NO_ROOM)
      return
    }
    pill.toggleAttribute('data-return', returning)
    hiddenAt = null
    if ((placement === 'slide' || squeezed) && state.box) fly(box, base, gone ? within(state.box, box) : state.box, under)
    else {
      stop()
      rest(base)
      stand(base, under, true)
    }
    const tone = target.getAttribute('data-tone')
    if (tone === null) pill.removeAttribute('data-tone')
    else pill.setAttribute('data-tone', tone)
    pill.setAttribute('data-visible', 'true')
    state = { target, box, visible: true }
  }

  const itemIn = (node: EventTarget | null): HTMLElement | null => {
    const item = node instanceof Element ? node.closest(items) : null
    return item instanceof HTMLElement && container.contains(item) ? item : null
  }

  const isDisabledItem = (node: EventTarget | null): boolean =>
    node instanceof Element && node.closest(settings.items) !== null && node.closest(items) === null

  const contains = (node: Element): boolean => container.contains(node)
  const onMove = (event: MouseEvent): void => {
    const next = stickyHover(event.target instanceof Element ? event.target : null, contains, items, hovered)
    const item = next instanceof HTMLElement ? next : null
    if (item === hovered) return
    hovered = item
    update()
  }
  const forget = (): void => {
    document.removeEventListener('pointermove', onOutside)
    if (!hovered) return
    hovered = null
    update()
  }
  const onOutside = (event: PointerEvent): void => {
    if (!inside(container.getBoundingClientRect(), event.clientX, event.clientY)) forget()
    else if (event.target instanceof Node && container.contains(event.target)) document.removeEventListener('pointermove', onOutside)
  }
  const onLeave = (event: Event): void => {
    if (!hovered) return
    if (event instanceof PointerEvent && inside(container.getBoundingClientRect(), event.clientX, event.clientY)) {
      document.addEventListener('pointermove', onOutside)
      return
    }
    forget()
  }
  const onFocusIn = (event: FocusEvent): void => {
    if (isDisabledItem(event.target)) return
    const item = itemIn(event.target)
    focused = item?.matches(':focus-visible') ? item : null
    if (focused) hovered = null
    update()
  }
  const onFocusOut = (event: FocusEvent): void => {
    if (event.relatedTarget instanceof Node && container.contains(event.relatedTarget)) return
    focused = null
    update()
  }
  const onScroll = (): void => {
    if (state.visible && state.box && !flying()) stand(state.box, ground(), true)
  }

  if (settings.hover) {
    container.addEventListener('pointermove', onMove)
    container.addEventListener('mousemove', onMove)
    container.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
  }
  if (settings.focus) {
    container.addEventListener('focusin', onFocusIn)
    container.addEventListener('focusout', onFocusOut)
  }
  if (pieces.feet.length > 0) container.addEventListener('scroll', onScroll)
  window.addEventListener(THEME_CONFIG.changeEvent, update)

  return {
    select(active, under, off) {
      chosen = { active, under, off }
      update()
    },
    disconnect() {
      stop()
      resizes.disconnect()
      presses.disconnect()
      mutations.disconnect()
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('mousemove', onMove)
      container.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('pointermove', onOutside)
      window.removeEventListener('blur', onLeave)
      container.removeEventListener('focusin', onFocusIn)
      container.removeEventListener('focusout', onFocusOut)
      container.removeEventListener('scroll', onScroll)
      window.removeEventListener(THEME_CONFIG.changeEvent, update)
    },
  }
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function usePill(options: PillOptions): PillParts {
  const { axis, items } = options
  const hover = options.hover ?? false
  const focus = options.focus ?? false
  const follow = options.follow ?? false
  const placed = options.placed ?? false
  const [container, setContainer] = useState<HTMLElement | null>(null)
  const [pill, setPill] = useState<HTMLElement | null>(null)
  const control = useRef<PillControl | null>(null)
  const selection = useRef(NOTHING)

  useLayoutEffect(() => {
    if (!container || !pill) return
    const connected = connectPill({ container, pill, axis, items, hover, focus, follow, placed })
    connected.select(selection.current.active, selection.current.under, selection.current.off)
    control.current = connected
    return () => {
      connected.disconnect()
      control.current = null
    }
  }, [container, pill, axis, items, hover, focus, follow, placed])

  const select: PillSelect = (active, under, off = false) => {
    selection.current = { active, under, off }
    control.current?.select(active, under, off)
  }

  return { container: setContainer, pill: setPill, select }
}
