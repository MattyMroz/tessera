import { isRightToLeft } from '../../behavior/direction'
import { followDrags } from '../../behavior/drag'
import { readPillar } from '../../behavior/pillar'
import { close, dragTo, shareOf, toPercent, type PaneSide, type Place, type Room, type Way } from './splitter-share'

export type EdgeRules = {
  readonly axis: Way['axis']
  readonly closes: PaneSide | undefined
  readonly onSlide: (share: number) => void
  readonly onLeave: (share: number | undefined) => void
  readonly onReset: () => void
}

type Parts = { readonly panes: HTMLElement; readonly start: HTMLElement; readonly end: HTMLElement; readonly grip: HTMLElement; readonly separator: HTMLElement }

type Strip = { readonly middle: number; readonly free: number }

type Hold = { readonly move: (event: PointerEvent) => void; readonly end: (how: 'released' | 'lost') => boolean }

const GRIP = "[data-slot='grip']"
const SEPARATOR = "[role='separator']"
const TWICE = 2

export function readWay(split: HTMLElement, axis: Way['axis']): Way {
  return { axis, isMirrored: isRightToLeft(split) }
}

export function readEdge(split: HTMLElement, axis: Way['axis'], closes: PaneSide | undefined): { readonly room: Room; readonly place: Place } {
  const { panes, start } = findParts(split)
  const length = axis === 'column' ? 'height' : 'width'
  const at = start.getBoundingClientRect()[length]
  const whole = panes.getBoundingClientRect()[length] - split.getBoundingClientRect()[length]
  const [least = 0, most = 0] = tryOut(split, [0, whole], length)
  const room = { whole, least, most, closes }
  const { closed } = panes.dataset
  return { room, place: closed === 'start' || closed === 'end' ? close(closed, room) : { at, closed: undefined } }
}

export function followEdge(split: HTMLElement, rules: EdgeRules): () => void {
  const listening = new AbortController()
  const { signal } = listening
  let strip: Strip | undefined
  let stillPresses = 0

  const stopDrags = followDrags(split, (press) => {
    strip = readStrip(split, rules.axis)
    const { move, end } = holdEdge(split, press, rules)
    return {
      move,
      end(how) {
        stillPresses = end(how) ? stillPresses + 1 : 0
        strip = undefined
      },
    }
  })
  const reset = (): void => {
    if (stillPresses >= TWICE) rules.onReset()
    stillPresses = 0
  }
  const passFocus = (): void => findParts(split).separator.focus({ preventScroll: true })
  const centerLine = (): void => {
    const { grip, separator } = findParts(split)
    if (separator.matches(':focus-visible')) grip.style.removeProperty('translate')
  }
  split.addEventListener('dblclick', reset, { signal })
  split.addEventListener('focus', passFocus, { signal })
  split.addEventListener('focusin', centerLine, { signal })
  split.addEventListener('pointermove', (hand) => moveLine(split, hand, rules.axis, strip ?? readStrip(split, rules.axis)), { signal })
  return () => {
    stopDrags()
    listening.abort()
  }
}

export function takeFocusFrom(split: HTMLElement, closed: PaneSide): void {
  const { start, end, separator } = findParts(split)
  if ((closed === 'start' ? start : end).contains(split.ownerDocument.activeElement)) separator.focus({ preventScroll: true })
}

function holdEdge(split: HTMLElement, press: PointerEvent, rules: EdgeRules): Hold {
  const { panes, start, separator } = findParts(split)
  const { room, place: first } = readEdge(split, rules.axis, rules.closes)
  const { axis, isMirrored } = readWay(split, rules.axis)
  const [near, inset, slack] = [readPillar(split, '--ts-fit-near'), readPillar(split, '--ts-fit-inset'), readPillar(split, '--ts-size-slack')]
  const magnet = { hold: inset, reach: near + inset }
  const along = ({ clientX, clientY }: PointerEvent): number => (axis === 'column' ? clientY : isMirrored ? -clientX : clientX)
  let last = first
  let isStill = true

  const write = (next: Place): void => {
    if (next.closed) takeFocusFrom(split, next.closed)
    if (next.closed || panes.dataset.closed) panes.dataset.held = next.closed ?? ''
    else delete panes.dataset.held
    start.style.flexBasis = `round(${next.at}px, var(--ts-size-pixel))`
    separator.ariaValueNow = String(toPercent(shareOf(next, room)))
  }
  split.dataset.held = ''
  return {
    move(event) {
      const moved = along(event) - along(press)
      const next = dragTo(first.at + moved, last, room, event.altKey ? undefined : magnet, slack)
      isStill &&= Math.abs(moved) <= slack
      if (next.at === last.at && next.closed === last.closed) return
      last = next
      write(next)
      rules.onSlide(shareOf(next, room))
    },
    end(how) {
      const isMoved = how === 'released' && (last.at !== first.at || last.closed !== first.closed)
      if (!isMoved && last !== first) write(first)
      rules.onLeave(isMoved ? shareOf(last, room) : undefined)
      start.style.removeProperty('flex-basis')
      delete panes.dataset.held
      delete split.dataset.held
      return isStill
    },
  }
}

function readStrip(split: HTMLElement, axis: Way['axis']): Strip {
  const { left, top, width, height } = split.getBoundingClientRect()
  const { offsetWidth, offsetHeight } = findParts(split).grip
  return axis === 'column' ? { middle: left + width / 2, free: width / 2 - offsetWidth } : { middle: top + height / 2, free: height / 2 - offsetHeight }
}

function moveLine(split: HTMLElement, hand: PointerEvent, axis: Way['axis'], { middle, free }: Strip): void {
  const away = (axis === 'column' ? hand.clientX : hand.clientY) - middle
  const offset = Math.max(-free, Math.min(free, away))
  if (free > 0) findParts(split).grip.style.translate = axis === 'column' ? `${offset}px` : `0 ${offset}px`
}

function tryOut(split: HTMLElement, bases: readonly number[], length: 'width' | 'height'): readonly number[] {
  const { panes, start, end } = findParts(split)
  const { width, height } = panes.getBoundingClientRect()
  const [copy, first, edge, last] = [panes, start, split, end].map(copyEmpty)
  if (!copy || !first || !edge || !last) return []
  Object.assign(copy.style, { position: 'absolute', visibility: 'hidden', width: `${width}px`, height: `${height}px` })
  copy.dataset.held = ''
  copy.append(first, edge, last)
  split.append(copy)
  const sizes = bases.map((basis) => {
    first.style.flexBasis = `${basis}px`
    return first.getBoundingClientRect()[length]
  })
  copy.remove()
  return sizes
}

function copyEmpty(element: HTMLElement): HTMLElement | undefined {
  const copy = element.cloneNode()
  if (!(copy instanceof HTMLElement)) return undefined
  copy.removeAttribute('id')
  return copy
}

function findParts(split: HTMLElement): Parts {
  const { parentElement: panes, previousElementSibling: start, nextElementSibling: end } = split
  const [grip, separator] = [split.querySelector(GRIP), split.querySelector(SEPARATOR)]
  if (!panes || !(start instanceof HTMLElement) || !(end instanceof HTMLElement) || !(grip instanceof HTMLElement) || !(separator instanceof HTMLElement)) {
    throw new Error('An edge has to stand between two panes')
  }
  return { panes, start, end, grip, separator }
}
