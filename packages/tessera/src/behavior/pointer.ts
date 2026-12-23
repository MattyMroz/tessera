export const PRIMARY_BUTTON = 0
export const PRIMARY_HELD = 1

type PointerAct = (event: PointerEvent) => void

export function forPointer(pointer: number): (act: PointerAct) => PointerAct {
  return (act) => (event) => {
    if (event.pointerId === pointer) act(event)
  }
}
