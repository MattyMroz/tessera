'use client'

import { useLayoutEffect, useRef, useState, type RefCallback } from 'react'
import { writeInstance } from '../parts/instance'
import { THEME_CONFIG } from '../theme/theme'
import { footFrames, framesOf, planFlight, restingOn, spareOf, type Box, type PillFlight, type ScreenAxis } from './edges'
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

type Pieces = { readonly frame: HTMLElement; readonly fill: HTMLElement; readonly feet: readonly HTMLElement[] }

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
const RTL = ':dir(rtl)'
const PRESSING = 'data-pressing'
const NOTHING: Selection = { active: null, under: null, off: false }

function piecesIn(pill: HTMLElement): Pieces {
  const frame = pill.querySelector<HTMLElement>(FRAME)
  const fill = pill.querySelector<HTMLElement>(FILL)
  if (!frame || !fill) throw new Error('A pill needs a frame with a fill')
  return { frame, fill, feet: [...pill.querySelectorAll<HTMLElement>(FOOT)] }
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

  const rest = (base: Box): void => {
    if (settings.placed) return
    pill.style.transform = `translate(${base.x}px, ${base.y}px)`
    writeInstance(pill, { '--ts-i-inline-size': `${base.width}px`, '--ts-i-block-size': `${base.height}px` })
  }

  const fly = (box: Box, base: Box, before: Box): void => {
    const elapsed = elapsedOf(running?.animations[0])
    const from = running && elapsed < running.flight.duration ? running.flight.at(elapsed) : restingOn(before, axis)
    const { slide, followSlide } = readMotion(container)
    const mirrored = axis === 'x' && container.matches(RTL)
    const flight = planFlight({ axis, from, to: box, walls: wallsOf(container, getComputedStyle(container), axis), slide: chases ? followSlide : slide })
    stop()
    rest(base)
    pill.toggleAttribute('data-mirrored', mirrored)
    if (!flight) return
    writeInstance(pill, { '--ts-i-spare': `${spareOf(flight, base)}px` })
    const frames = framesOf(flight, base, mirrored)
    const timing: KeyframeAnimationOptions = { duration: flight.duration, easing: 'linear' }
    const steps = pieces.feet.length > 0 ? footFrames(flight, base) : []
    const animations = [
      pieces.frame.animate(frames.frame, timing),
      pieces.fill.animate(frames.fill, timing),
      ...pieces.feet.map((foot, index) => foot.animate(steps[index] ?? [], timing)),
    ]
    const now = document.timeline.currentTime
    if (typeof now === 'number') animations.forEach((animation) => (animation.startTime = now))
    running = { flight, animations }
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
    pressed = pressing
    if (placement === 'stay') return
    if (placement === 'hide' || !target || !box || !base) {
      if (state.visible) {
        hiddenAt = frameTime()
        fading = pill.getAttribute('data-variant') === 'hover' && !chosen.off
      }
      pill.setAttribute('data-visible', 'false')
      state = { ...state, visible: false }
      return
    }
    pill.toggleAttribute('data-return', returning)
    hiddenAt = null
    if ((placement === 'slide' || squeezed) && state.box) fly(box, base, state.box)
    else {
      stop()
      rest(base)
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
