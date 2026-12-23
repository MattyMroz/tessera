import { PRIMARY_BUTTON } from '../pointer'
import { PRESSING, type PressBoard } from './press-board'
import { findPressable } from './pressable'

type Held = { readonly element: Element; readonly area: DOMRect }

function isInside({ left, right, top, bottom }: DOMRect, x: number, y: number): boolean {
  return x >= left && x <= right && y >= top && y <= bottom
}

export function followPointers(page: Document, board: PressBoard, signal: AbortSignal): void {
  const held = new Map<number, Held>()
  const everywhere = { capture: true, signal }

  const move = (event: PointerEvent): void => {
    const press = held.get(event.pointerId)
    if (!press) return
    const inside = isInside(press.area, event.clientX, event.clientY)
    if (inside === press.element.hasAttribute(PRESSING)) return
    if (inside) board.press(press.element, event.timeStamp)
    else board.lift(press.element)
  }

  const end = (event: PointerEvent): void => {
    const press = held.get(event.pointerId)
    held.delete(event.pointerId)
    if (press?.element.hasAttribute(PRESSING)) board.release(press.element, event.timeStamp)
  }

  const start = (event: PointerEvent): void => {
    if (event.button !== PRIMARY_BUTTON) return
    const element = findPressable(event)
    if (!element) return
    held.set(event.pointerId, { element, area: element.getBoundingClientRect() })
    board.press(element, event.timeStamp)
  }

  page.addEventListener('pointerdown', start, everywhere)
  page.addEventListener('pointermove', move, everywhere)
  page.addEventListener('pointerup', end, everywhere)
  page.addEventListener('pointercancel', end, everywhere)
  page.defaultView?.addEventListener('blur', () => held.clear(), { signal })
}
