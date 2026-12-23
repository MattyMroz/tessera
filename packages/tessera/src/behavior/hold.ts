export type HoldRules = {
  readonly wait: () => number
  readonly repeat: () => number
  readonly step: (event: MouseEvent) => boolean
  readonly settle?: (() => void) | undefined
}

const PRIMARY_BUTTON = 0
const PRIMARY_HELD = 1

export function followHolds(button: HTMLElement, rules: HoldRules): () => void {
  const listening = new AbortController()
  const { signal } = listening
  let stopHold = (): void => undefined

  const press = (event: PointerEvent): void => {
    if (event.button !== PRIMARY_BUTTON) return
    stopHold()
    if (button.hasPointerCapture(event.pointerId)) button.releasePointerCapture(event.pointerId)
    stopHold = startHold(button, event, rules)
  }
  const click = (event: MouseEvent): void => {
    if (event.detail === 0 && rules.step(event)) rules.settle?.()
  }

  button.addEventListener('pointerdown', press, { signal })
  button.addEventListener('click', click, { signal })
  return () => {
    stopHold()
    listening.abort()
  }
}

function startHold(button: HTMLElement, press: PointerEvent, { wait, repeat, step, settle }: HoldRules): () => void {
  const listening = new AbortController()
  const { signal } = listening
  const isTouch = press.pointerType === 'touch'
  let stepped = false
  let timer: ReturnType<typeof setTimeout> | undefined

  const stepNow = (): boolean => {
    const changed = step(press)
    stepped ||= changed
    return changed
  }
  const stepAfter = (time: number): void => {
    clearTimeout(timer)
    timer = setTimeout(() => stepNow() && stepAfter(repeat()), time)
  }
  const stop = (): void => {
    if (signal.aborted) return
    clearTimeout(timer)
    listening.abort()
    if (stepped) settle?.()
  }
  const release = (): void => {
    if (isTouch && !stepped) stepNow()
    stop()
  }
  const comeBack = ({ buttons }: PointerEvent): void => {
    if (stepped && (buttons & PRIMARY_HELD) !== 0) stepAfter(repeat())
  }
  const own = (act: (event: PointerEvent) => void) => (event: PointerEvent) => {
    if (event.pointerId === press.pointerId) act(event)
  }

  button.addEventListener('pointerup', own(release), { signal })
  button.addEventListener('pointerleave', own(() => clearTimeout(timer)), { signal })
  button.addEventListener('pointerenter', own(comeBack), { signal })
  button.addEventListener('contextmenu', (event) => event.preventDefault(), { signal })
  for (const type of ['pointerup', 'pointercancel'] as const) button.ownerDocument.addEventListener(type, own(stop), { signal })
  button.ownerDocument.defaultView?.addEventListener('blur', stop, { signal })
  if (isTouch || stepNow()) stepAfter(wait())
  return stop
}
