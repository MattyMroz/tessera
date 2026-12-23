export type Point = { readonly x: number; readonly y: number }

export type Side = Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>

export function isHeadingInto(from: Point, to: Point, target: Side): boolean {
  const isToTheRight = target.left + target.right > from.x * 2
  const edge = isToTheRight ? target.left : target.right
  const way = to.x - from.x
  if (isToTheRight ? to.x >= edge : to.x <= edge) return true
  if (isToTheRight ? way <= 0 : way >= 0) return false
  const arrival = to.y + ((to.y - from.y) * (edge - to.x)) / way
  return arrival >= target.top && arrival <= target.bottom
}
