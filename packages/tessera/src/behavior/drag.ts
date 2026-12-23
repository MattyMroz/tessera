export const DRAG_ENDS = ['released', 'lost'] as const

export type DragEnd = (typeof DRAG_ENDS)[number]

export type Drag = { readonly move: (event: PointerEvent) => void; readonly end: (how: DragEnd) => void }

export type DragStart = (press: PointerEvent) => Drag | undefined

export type DragRules = { readonly slop: () => number; readonly touchWait?: (() => number) | undefined }

type Grip = { readonly pointer: number; readonly isDragging: () => boolean; readonly finish: (how: DragEnd) => void }

const PRIMARY_BUTTON = 0
const PRIMARY_HELD = 1

const pressesTaken = new WeakSet<Event>()

export function followDrags(handle: HTMLElement, start: DragStart, rules?: DragRules): () => void {
  const listening = new AbortController()
  const { signal } = listening
  let grip: Grip | undefined

  const press = (event: PointerEvent): void => {
    if (event.pointerId === grip?.pointer) grip.finish('lost')
    if (event.button !== PRIMARY_BUTTON || grip || pressesTaken.has(event)) return
    grip = holdPointer(handle, event, start, rules, () => (grip = undefined))
    if (grip) pressesTaken.add(event)
  }
  const keepFromScrolling = (event: TouchEvent): void => {
    if (grip?.isDragging()) event.preventDefault()
  }

  handle.addEventListener('pointerdown', press, { signal })
  if (rules?.touchWait) handle.addEventListener('touchmove', keepFromScrolling, { passive: false, signal })
  return () => {
    grip?.finish('lost')
    listening.abort()
  }
}

function holdPointer(handle: HTMLElement, press: PointerEvent, start: DragStart, rules: DragRules | undefined, onEnd: () => void): Grip | undefined {
  const listening = new AbortController()
  const wait = press.pointerType === 'touch' ? rules?.touchWait?.() : undefined
  const reach = rules?.slop() ?? 0
  let drag: Drag | undefined
  let timer: ReturnType<typeof setTimeout> | undefined

  const finish = (how: DragEnd): void => {
    clearTimeout(timer)
    listening.abort()
    onEnd()
    if (handle.hasPointerCapture(press.pointerId)) handle.releasePointerCapture(press.pointerId)
    if (drag && rules) swallowClickOfRelease(handle.ownerDocument, how)
    drag?.end(how)
  }
  const begin = (): void => {
    drag = start(press)
    if (drag) handle.setPointerCapture(press.pointerId)
    else finish('lost')
  }
  const move = (event: PointerEvent): void => {
    const isAway = Math.hypot(event.clientX - press.clientX, event.clientY - press.clientY) > reach
    if (!drag && isAway && wait !== undefined) finish('lost')
    else if (!drag && isAway) begin()
    drag?.move(event)
  }

  if (!rules) {
    begin()
    if (!drag) return undefined
  }
  if (wait !== undefined) timer = setTimeout(begin, wait)
  const grip = { pointer: press.pointerId, isDragging: () => drag !== undefined, finish }
  followPointer(handle.ownerDocument, grip, move, listening.signal)
  return grip
}

function followPointer(page: Document, { pointer, isDragging, finish }: Grip, move: (event: PointerEvent) => void, signal: AbortSignal): void {
  const everywhere = { capture: true, signal }
  const own = (act: (event: PointerEvent) => void) => (event: PointerEvent) => {
    if (event.pointerId === pointer) act(event)
  }
  const follow = (event: PointerEvent): void => {
    if ((event.buttons & PRIMARY_HELD) !== 0) move(event)
    else finish(event.button === PRIMARY_BUTTON ? 'released' : 'lost')
  }
  const keepFromBrowser = (event: Event): void => {
    if (event.type === 'dragstart' || isDragging()) event.preventDefault()
  }
  const pressKey = (event: KeyboardEvent): void => {
    if (!isDragging() || (event.key !== 'Escape' && event.key !== 'Alt')) return
    event.preventDefault()
    if (event.key === 'Alt') return
    event.stopPropagation()
    finish('lost')
  }
  page.addEventListener('pointermove', own(follow), everywhere)
  page.addEventListener('pointerup', own(() => finish('released')), everywhere)
  page.addEventListener('pointercancel', own(() => finish('lost')), everywhere)
  for (const type of ['dragstart', 'contextmenu']) page.addEventListener(type, keepFromBrowser, everywhere)
  for (const type of ['keydown', 'keyup'] as const) page.addEventListener(type, pressKey, everywhere)
  page.defaultView?.addEventListener('blur', () => finish('lost'), { signal })
}

function swallowClickOfRelease(page: Document, how: DragEnd): void {
  const listening = new AbortController()
  const everywhere = { capture: true, signal: listening.signal }
  const forget = (): void => listening.abort()
  const forgetSoon = (): void => void setTimeout(forget)
  const swallow = (event: MouseEvent): void => {
    if (event.detail === 0) return
    event.preventDefault()
    event.stopPropagation()
  }
  page.addEventListener('click', swallow, everywhere)
  page.addEventListener('pointerdown', forget, everywhere)
  if (how === 'released') forgetSoon()
  else page.addEventListener('pointerup', forgetSoon, everywhere)
}
