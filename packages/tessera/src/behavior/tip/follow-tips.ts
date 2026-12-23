import { findTip, type Tip } from './find-tip'
import { holdTouch } from './hold-touch'
import { createTipClock, type TipClock, type TipTimes } from './tip-clock'
import { watchAnchor } from './watch-anchor'

export type TipRules = {
  readonly readTimes: () => TipTimes & { readonly hold: number; readonly slack: number }
  readonly covers: (x: number, y: number) => boolean
  readonly onShow: (tip: Tip | undefined) => void
}

const MOVING_KEYS: ReadonlySet<string> = new Set(['Tab', 'Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'])
const PRESSING_KEYS: ReadonlySet<string> = new Set(['Enter', ' '])

export function followTips(page: Document, { readTimes, covers, onShow }: TipRules): () => void {
  const listening = new AbortController()
  let place = { x: Number.NaN, y: Number.NaN }
  let forgetAnchor = (): void => undefined

  const clock = createTipClock<Tip>({
    readTimes,
    isHeld: () => covers(place.x, place.y),
    onShow(tip) {
      forgetAnchor()
      forgetAnchor = tip ? watchAnchor(tip, clock.show) : () => undefined
      onShow(tip)
    },
  })
  page.addEventListener('pointermove', ({ clientX, clientY }) => (place = { x: clientX, y: clientY }), { capture: true, passive: true, signal: listening.signal })
  followPointer(page, clock, readTimes, listening.signal)
  followKeys(page, clock, listening.signal)
  return () => {
    listening.abort()
    clock.show(undefined)
  }
}

function followPointer(page: Document, clock: TipClock<Tip>, readTimes: TipRules['readTimes'], signal: AbortSignal): void {
  let silent: HTMLElement | undefined
  let dropTouch = (): void => undefined

  const aim = (tip: Tip | undefined): void => {
    if (tip?.anchor !== silent) silent = undefined
    clock.aim(silent ? undefined : tip)
  }
  const enter = ({ pointerType, buttons, target }: PointerEvent): void => {
    if (pointerType !== 'touch' && buttons === 0) aim(findTip(target))
  }
  const leave = ({ pointerType, relatedTarget }: PointerEvent): void => {
    if (pointerType !== 'touch' && !relatedTarget) aim(undefined)
  }
  const press = (event: PointerEvent): void => {
    dropTouch()
    silent = findTip(event.target)?.anchor
    clock.show(undefined)
    if (event.pointerType === 'touch') dropTouch = holdTouch(event, readTimes(), clock.show)
  }

  const everywhere = { capture: true, signal }
  page.addEventListener('pointerover', enter, everywhere)
  page.addEventListener('pointerout', leave, everywhere)
  page.addEventListener('pointerdown', press, everywhere)
  page.addEventListener('keydown', ({ key }) => PRESSING_KEYS.has(key) && (silent = clock.shown()?.anchor), everywhere)
  signal.addEventListener('abort', () => dropTouch())
}

function followKeys(page: Document, clock: TipClock<Tip>, signal: AbortSignal): void {
  let isMoving = false

  const press = (event: KeyboardEvent): void => {
    isMoving = MOVING_KEYS.has(event.key)
    if (PRESSING_KEYS.has(event.key)) clock.show(undefined)
    if (event.key !== 'Escape' || !clock.shown()) return
    event.stopImmediatePropagation()
    clock.show(undefined)
  }
  const arrive = ({ target }: FocusEvent): void => {
    if (isMoving && target instanceof Element && target.matches(':focus-visible')) clock.show(findTip(target))
  }
  const scroll = ({ target }: Event): void => {
    const anchor = clock.shown()?.anchor
    if (!isMoving && anchor && target instanceof Node && target.contains(anchor)) clock.show(undefined)
  }

  const everywhere = { capture: true, signal }
  page.addEventListener('keydown', press, everywhere)
  page.addEventListener('pointermove', () => (isMoving = false), { ...everywhere, passive: true })
  page.addEventListener('focusin', arrive, everywhere)
  page.addEventListener('scroll', scroll, { ...everywhere, passive: true })
  page.defaultView?.addEventListener('blur', () => clock.show(undefined), { signal })
}
