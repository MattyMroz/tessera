import { listControls } from './things'

export function listAround(element: Element): readonly Element[] {
  const around: Element[] = []
  for (let one: Element | null = element; one; one = one.parentElement) around.push(one)
  return around
}

export function focusWhatIsLeft(around: readonly Element[], leaving: Element): void {
  const place = around.find((element) => element.isConnected)
  const [control] = place ? listControls(place).filter((one) => !leaving.contains(one)) : []
  control?.focus({ preventScroll: true })
}
