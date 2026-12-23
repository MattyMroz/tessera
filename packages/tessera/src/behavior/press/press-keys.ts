import type { PressBoard } from './press-board'
import { findPressable } from './pressable'

const SPACE = ' '
const ENTER = 'Enter'
const LINK = 'a[href]'

export function followKeys(page: Document, board: PressBoard, signal: AbortSignal): void {
  const everywhere = { capture: true, signal }
  let spaced: Element | undefined

  const forget = (): void => {
    if (spaced) board.lift(spaced)
    spaced = undefined
  }

  const down = (event: KeyboardEvent): void => {
    if (event.repeat || (event.key !== SPACE && event.key !== ENTER)) return
    const element = findPressable(event)
    if (!element || (event.key === SPACE && element.matches(LINK))) return
    board.press(element, event.timeStamp)
    if (event.key === ENTER) {
      board.release(element, event.timeStamp)
      return
    }
    if (spaced !== element) forget()
    spaced = element
  }

  const up = (event: KeyboardEvent): void => {
    if (event.key !== SPACE || !spaced) return
    board.release(spaced, event.timeStamp)
    spaced = undefined
  }

  page.addEventListener('keydown', down, everywhere)
  page.addEventListener('keyup', up, everywhere)
  page.addEventListener('focusout', forget, everywhere)
}
