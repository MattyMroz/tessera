'use client'

import type { ReactNode } from 'react'
import type { Rect } from '../../sliding/targets'
import { writeInstance } from '../../parts/instance'
import { copyScope } from '../../parts/scope'
import type { Slide } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'
import type { Choices } from '../../theme/theme'
import { drawArrow } from './tip-arrow'
import { movingFrom, springsTo, tipFrames, type TipCourse, type TipSpan } from './tip-course'

export const TOOLTIP_OPEN_DELAY = 400

export const TOOLTIP_GROUP_GRACE = 400

export const TOOLTIP_CLOSE_DELAY = 100

export type TipSide = 'top' | 'bottom' | 'left' | 'right'

export type TipLook = 'capsule' | 'bubble'

export type TipSize = { readonly width: number; readonly height: number }

export type TipPlace = { readonly side: TipSide; readonly x: number; readonly y: number; readonly arrow: number }

export type TipShown = { readonly content: ReactNode; readonly previous: ReactNode; readonly turn: number }

type Entry = 'appear' | 'instant' | 'move'

type TipPlaced = { readonly target: HTMLElement; readonly turn: number; readonly content: ReactNode }

const FLIP: Readonly<Record<TipSide, TipSide>> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
const SIZED = '[data-size]'
const SMALLER: Readonly<Record<Choices['size'], Choices['size']>> = { xs: 'xs', sm: 'xs', md: 'sm', lg: 'md', xl: 'lg' }
const LABEL = "[data-slot='label']:not([data-leaving])"
const LEAVING = "[data-slot='label'][data-leaving]"
const ARROW = "[data-slot='arrow']"
const ARROW_SHAPE = `${ARROW} > svg`
const ENTERING = 'data-entering'
const SQUISH = 'data-squish'
const ROOM = '--ts-i-tip-room'
const OPEN = 'data-open'
const SNAP = 'data-snap'
const INSTANT = 'data-instant'
const DESCRIBED = 'aria-describedby'
const TOUCH = 'touch'
const LAYOUT_UNITS = 64
const ESCAPE = 'Escape'
const ENTER = 'Enter'
const SPACE = ' '
const VALUE = 'aria-valuenow'
const VALUE_KEYS: ReadonlySet<string> = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'])
const HIDDEN: TipShown = { content: null, previous: null, turn: 0 }

function scaleOf(element: Element): number {
  return Number.parseFloat(getComputedStyle(element).scale) || 1
}

function unscaled(label: Element, zoom: number): number {
  return label.getBoundingClientRect().width / scaleOf(label) / zoom
}

function entering(label: Element | null | undefined): boolean {
  return label?.getAnimations()[0] !== undefined
}

function centre(start: number, size: number): number {
  return start + size / 2
}

function within(start: number, size: number, edge: number, room: number): number {
  if (room - edge * 2 <= size) return (room - size) / 2
  return Math.min(Math.max(start, edge), room - edge - size)
}

function fits(side: TipSide, trigger: Rect, size: TipSize, gap: number, view: TipSize): boolean {
  if (side === 'top') return trigger.top - gap - size.height >= gap
  if (side === 'bottom') return trigger.top + trigger.height + gap + size.height <= view.height - gap
  if (side === 'left') return trigger.left - gap - size.width >= gap
  return trigger.left + trigger.width + gap + size.width <= view.width - gap
}

export function placeTip(trigger: Rect, size: TipSize, gap: number, view: TipSize, wanted: TipSide): TipPlace {
  const side = fits(wanted, trigger, size, gap, view) || !fits(FLIP[wanted], trigger, size, gap, view) ? wanted : FLIP[wanted]
  if (side === 'top' || side === 'bottom') {
    const middle = centre(trigger.left, trigger.width)
    const x = within(middle - size.width / 2, size.width, gap, view.width)
    const y = side === 'top' ? trigger.top - gap - size.height : trigger.top + trigger.height + gap
    return { side, x, y, arrow: middle - x }
  }
  const middle = centre(trigger.top, trigger.height)
  const y = within(middle - size.height / 2, size.height, gap, view.height)
  const x = side === 'left' ? trigger.left - gap - size.width : trigger.left + trigger.width + gap
  return { side, x, y, arrow: middle - y }
}

let current: TipGroup | null = null
let hiddenAt = Number.NEGATIVE_INFINITY

function warm(): boolean {
  return current !== null || performance.now() - hiddenAt <= TOOLTIP_GROUP_GRACE
}

function pixels(value: string): number {
  const amount = Number.parseFloat(value)
  return Number.isFinite(amount) ? amount : 0
}

function isSize(value: string | null | undefined): value is Choices['size'] {
  return value != null && Object.hasOwn(SMALLER, value)
}

function shrink(trigger: Element, element: HTMLElement): void {
  const size = trigger.closest(SIZED)?.getAttribute('data-size')
  if (isSize(size)) element.dataset.size = SMALLER[size]
}

function paceOf(element: HTMLElement, look: TipLook): Slide {
  const { slide, followSlide } = readMotion(element)
  return look === 'capsule' ? { ...slide, lead: slide.climb, trail: slide.climb } : followSlide
}

function spanOf(bubble: Rect, pointer: Element | null, offset: number, zoom: number): TipSpan {
  const left = bubble.left - offset * (1 - zoom)
  const root = left + offset
  const tip = pointer?.getBoundingClientRect()
  return { left, right: left + bubble.width / zoom, arrow: tip ? root + (centre(tip.left, tip.width) - root) / zoom : root }
}

type TriggerEvent = { readonly currentTarget: HTMLElement; readonly pointerType?: string; readonly key?: string; readonly relatedTarget?: EventTarget | null }

export type TipTriggerProps = {
  readonly 'data-tooltip-trigger': ''
  readonly onPointerEnter: (event: TriggerEvent) => void
  readonly onPointerLeave: (event: TriggerEvent) => void
  readonly onPointerDown: (event: TriggerEvent) => void
  readonly onFocus: (event: TriggerEvent) => void
  readonly onBlur: (event: TriggerEvent) => void
  readonly onKeyDown: (event: TriggerEvent) => void
}

export type TipGroup = {
  readonly subscribe: (listener: () => void) => () => void
  readonly shown: () => TipShown
  readonly attach: (bubble: HTMLElement | null) => void
  readonly describe: (trigger: HTMLElement, content: ReactNode) => void
  readonly trigger: TipTriggerProps
  readonly enterGroup: () => void
  readonly leaveGroup: () => void
  readonly hide: () => void
  readonly placed: () => void
}

export type TipGroupOptions = {
  readonly look: TipLook
  readonly side: () => TipSide
  readonly heldByGroup: boolean
}

export function createTipGroup(options: TipGroupOptions): TipGroup {
  const listeners = new Set<() => void>()
  const contents = new WeakMap<HTMLElement, ReactNode>()
  let bubble: HTMLElement | null = null
  let course: TipCourse | undefined
  let target: HTMLElement | null = null
  let entry: Entry = 'appear'
  let state: TipShown = HIDDEN
  let settled: TipPlaced | null = null
  let pressed: HTMLElement | null = null
  let opening: number | undefined
  let closing: number | undefined
  let fading = 0

  const notify = (): void => {
    for (const listener of listeners) listener()
  }

  const clearTimers = (): void => {
    window.clearTimeout(opening)
    window.clearTimeout(closing)
  }

  const onScroll = (): void => group.hide()

  const stretch = (element: HTMLElement, arrow: HTMLElement | null, from: TipSpan, to: TipSpan, top: number): TipCourse | undefined => {
    const slide = paceOf(element, options.look)
    if (slide.lead <= 0) return undefined
    const springs = springsTo(movingFrom(from, course), to, slide)
    const frames = tipFrames(springs, slide, top)
    const timing = { duration: frames.duration, easing: 'linear' }
    const runs = [element.animate(frames.bubble, timing)]
    if (arrow) runs.push(arrow.animate(frames.arrow, timing))
    return { ...springs, runs }
  }

  const show = (trigger: HTMLElement, next: Entry): void => {
    clearTimers()
    if (current && current !== group) current.hide()
    if (target && target !== trigger) target.removeAttribute(DESCRIBED)
    const move = next === 'move'
    const rising = move && entering(bubble?.querySelector(LABEL))
    target = trigger
    entry = next
    fading += 1
    current = group
    document.addEventListener('scroll', onScroll, { capture: true, passive: true, once: true })
    const content = contents.get(trigger) ?? null
    state = rising ? { ...state, content } : { content, previous: move ? state.content : null, turn: state.turn + 1 }
    notify()
  }

  const begin = (trigger: HTMLElement, keyboard: boolean): void => {
    if (pressed === trigger) return
    window.clearTimeout(closing)
    if (current === group && target !== null && bubble?.hasAttribute(OPEN)) {
      if (target !== trigger) show(trigger, 'move')
      return
    }
    if (keyboard || warm()) {
      show(trigger, 'instant')
      return
    }
    window.clearTimeout(opening)
    opening = window.setTimeout(() => show(trigger, 'appear'), TOOLTIP_OPEN_DELAY)
  }

  const later = (): void => {
    window.clearTimeout(opening)
    window.clearTimeout(closing)
    closing = window.setTimeout(() => group.hide(), TOOLTIP_CLOSE_DELAY)
  }

  const group: TipGroup = {
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    shown: () => state,
    attach(element) {
      bubble = element
    },
    describe(trigger, content) {
      contents.set(trigger, content)
    },
    trigger: {
      'data-tooltip-trigger': '',
      onPointerEnter({ currentTarget, pointerType }) {
        if (pointerType !== TOUCH) begin(currentTarget, false)
      },
      onPointerLeave({ currentTarget }) {
        if (pressed === currentTarget) pressed = null
        window.clearTimeout(opening)
        if (!options.heldByGroup) later()
      },
      onPointerDown({ currentTarget }) {
        pressed = currentTarget
        group.hide()
      },
      onFocus({ currentTarget }) {
        if (currentTarget.matches(':focus-visible')) begin(currentTarget, true)
      },
      onBlur({ currentTarget, relatedTarget }) {
        if (pressed === currentTarget) pressed = null
        if (!(relatedTarget instanceof HTMLElement && contents.has(relatedTarget))) group.hide()
      },
      onKeyDown({ currentTarget, key }) {
        const activates = key === ENTER || key === SPACE || (key !== undefined && VALUE_KEYS.has(key) && currentTarget.hasAttribute(VALUE))
        if (activates) pressed = currentTarget
        if (activates || key === ESCAPE) group.hide()
      },
    },
    enterGroup() {
      window.clearTimeout(closing)
    },
    leaveGroup: later,
    hide() {
      clearTimers()
      if (current !== group) return
      current = null
      hiddenAt = performance.now()
      target?.removeAttribute(DESCRIBED)
      target = null
      settled = null
      const element = bubble
      if (!element) return
      element.removeAttribute(OPEN)
      const turn = fading
      void Promise.allSettled(element.getAnimations().map((animation) => animation.finished)).then(() => {
        if (turn !== fading || current === group) return
        if (element.matches(':popover-open')) element.hidePopover()
        state = HIDDEN
        notify()
      })
    },
    placed() {
      const element = bubble
      const trigger = target
      if (!element || !trigger || current !== group) return
      if (settled?.target === trigger && settled.turn === state.turn && settled.content === state.content) return
      settled = { target: trigger, turn: state.turn, content: state.content }
      const capsule = options.look === 'capsule'
      copyScope(trigger, element)
      if (capsule) shrink(trigger, element)
      if (!element.matches(':popover-open')) element.showPopover()
      const label = element.querySelector<HTMLElement>(LABEL)
      if (!label) return
      element.dataset.side ??= options.side()
      const style = getComputedStyle(element)
      const clip = label.parentElement
      if (!clip) return
      const zoom = scaleOf(element)
      const box = element.getBoundingClientRect()
      const chrome = pixels(style.paddingLeft) + pixels(style.paddingRight) + pixels(style.borderLeftWidth) + pixels(style.borderRightWidth)
      const shown = box.width / zoom - chrome
      const gap = pixels(style.marginBottom)
      const height = pixels(style.height)
      const radius = pixels(style.borderTopLeftRadius)
      const pointer = element.querySelector<HTMLElement>(ARROW)
      const arrow = element.querySelector<SVGSVGElement>(ARROW_SHAPE)
      const side = arrow ? pixels(getComputedStyle(arrow).width) / 2 : 0
      const leaving = element.querySelector<HTMLElement>(LEAVING)
      const out = leaving ? unscaled(leaving, zoom) : 0
      const anchor = trigger.getBoundingClientRect()
      const from = spanOf(box, pointer, pixels(element.style.getPropertyValue('--ts-i-tip-arrow')), zoom)
      const top = element.style.getPropertyValue('--ts-i-tip-y')
      const room = `${window.innerWidth - gap * 2 - chrome}px`
      if (label.style.getPropertyValue(ROOM) !== room) writeInstance(label, { [ROOM]: room })
      const text = unscaled(label, zoom)
      const width = (Math.ceil((text + chrome) * LAYOUT_UNITS) + 1) / LAYOUT_UNITS
      const place = placeTip(anchor, { width, height }, gap, { width: window.innerWidth, height: window.innerHeight }, options.side())
      element.toggleAttribute(SNAP, entry !== 'move')
      element.toggleAttribute(INSTANT, entry === 'instant')
      if (entry === 'instant') element.setAttribute(OPEN, '')
      element.dataset.side = place.side
      const level = top === `${place.y}px` && (place.side === 'top' || place.side === 'bottom')
      const left = place.x
      const next = entry === 'move' && level ? stretch(element, pointer, from, { left, right: left + width, arrow: left + place.arrow }, place.y) : undefined
      course?.runs.forEach((run) => run.cancel())
      course = next
      writeInstance(element, {
        '--ts-i-tip-x': `${place.x}px`,
        '--ts-i-tip-y': `${place.y}px`,
        '--ts-i-tip-width': `${width}px`,
        '--ts-i-tip-arrow': `${place.arrow}px`,
      })
      if (arrow) {
        const across = place.side === 'top' || place.side === 'bottom'
        drawArrow(arrow, {
          size: side,
          length: across ? width : height,
          across: across ? height : width,
          radius,
          offset: place.arrow,
          direction: place.side === 'bottom' || place.side === 'left' ? 1 : -1,
        })
      }
      writeInstance(label, { '--ts-i-tip-squish': entry === 'move' && !capsule ? Math.min(1, shown / text) : 1 })
      if (leaving) writeInstance(leaving, { '--ts-i-tip-squish': capsule ? 1 : Math.min(1, text / out) })
      label.setAttribute(SQUISH, '')
      void element.offsetWidth
      label.removeAttribute(SQUISH)
      element.removeAttribute(SNAP)
      element.removeAttribute(INSTANT)
      element.setAttribute(OPEN, '')
      label.removeAttribute(ENTERING)
      trigger.setAttribute(DESCRIBED, element.id)
      entry = 'move'
      if (!leaving) return
      const { turn } = state
      void Promise.allSettled(leaving.getAnimations().map((animation) => animation.finished)).then(() => {
        if (state.turn !== turn || state.previous === null) return
        state = { ...state, previous: null }
        notify()
      })
    },
  }
  return group
}
