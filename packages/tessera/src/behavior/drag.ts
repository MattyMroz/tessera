// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const NO_BUTTONS = 0

// ── Types ─────────────────────────────────────────────────────────────────────

export type DragEnd = 'released' | 'lost'

export type Drag = {
  readonly move: (event: PointerEvent) => void
  readonly end: (how: DragEnd) => void
}

type Held = { readonly pointer: number; readonly drag: Drag; readonly listening: AbortController }

// ── Drags ─────────────────────────────────────────────────────────────────────

export function followDrags(handle: HTMLElement, start: (event: PointerEvent) => Drag | undefined): () => void {
  const page = handle.ownerDocument
  let held: Held | undefined

  const finish = (how: DragEnd): void => {
    const grip = held
    if (!grip) return
    held = undefined
    grip.listening.abort()
    if (handle.hasPointerCapture(grip.pointer)) handle.releasePointerCapture(grip.pointer)
    grip.drag.end(how)
  }

  const move = (event: PointerEvent): void => {
    if (!held || event.pointerId !== held.pointer) return
    if (event.buttons === NO_BUTTONS) finish('lost')
    else held.drag.move(event)
  }

  const finishOf = (how: DragEnd) => (event: PointerEvent): void => {
    if (event.pointerId === held?.pointer) finish(how)
  }

  const down = (event: PointerEvent): void => {
    if (event.pointerId === held?.pointer) finish('lost')
    if (event.button !== PRIMARY_BUTTON || held) return
    const drag = start(event)
    if (!drag) return
    const listening = new AbortController()
    const everywhere = { capture: true, signal: listening.signal }
    held = { pointer: event.pointerId, drag, listening }
    page.addEventListener('pointermove', move, everywhere)
    page.addEventListener('pointerup', finishOf('released'), everywhere)
    page.addEventListener('pointercancel', finishOf('lost'), everywhere)
    page.addEventListener('dragstart', (selection) => selection.preventDefault(), everywhere)
    handle.setPointerCapture(event.pointerId)
  }

  handle.addEventListener('pointerdown', down)
  return () => {
    finish('lost')
    handle.removeEventListener('pointerdown', down)
  }
}
