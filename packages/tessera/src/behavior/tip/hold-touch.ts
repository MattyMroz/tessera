import { swallowClick } from '../swallow-click'
import { findTip, type Tip } from './find-tip'

export type TouchRules = { readonly hold: number; readonly slack: number }

const HELD = '[data-held]'

export function holdTouch(press: PointerEvent, { hold, slack }: TouchRules, show: (tip: Tip | undefined) => void): () => void {
  const target = press.target instanceof Element ? press.target : undefined
  const page = target?.ownerDocument ?? document
  const listening = new AbortController()
  const everywhere = { capture: true, signal: listening.signal }

  const read = (): void => {
    const tip = target?.closest(HELD) ? undefined : findTip(target ?? null)
    if (!tip) return
    show({ ...tip, side: 'top' })
    swallowClick(page)
    page.addEventListener('contextmenu', (event) => event.preventDefault(), everywhere)
  }
  const timer = setTimeout(read, hold)
  const drop = (): void => {
    clearTimeout(timer)
    listening.abort()
  }
  const own = (act: (event: PointerEvent) => void) => (event: PointerEvent) => {
    if (event.pointerId === press.pointerId) act(event)
  }
  const giveUp = (): void => {
    drop()
    show(undefined)
  }
  const move = ({ clientX, clientY }: PointerEvent): void => {
    if (Math.hypot(clientX - press.clientX, clientY - press.clientY) > slack) giveUp()
  }

  page.addEventListener('pointermove', own(move), everywhere)
  page.addEventListener('pointerup', own(drop), everywhere)
  page.addEventListener('pointercancel', own(giveUp), everywhere)
  return drop
}
