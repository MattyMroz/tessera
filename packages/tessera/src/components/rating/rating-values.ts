export type Cell = { readonly left: number; readonly right: number }

export function shareOf(value: number, place: number): number {
  return Math.min(1, Math.max(0, value - place))
}

export function valueUnder(cells: readonly Cell[], x: number, step: number): number | undefined {
  const [first, second = first] = cells
  if (!first || !second) return undefined
  const isMirrored = second.left < first.left
  const width = first.right - first.left
  const pitch = first === second ? width : Math.abs(second.left - first.left)
  const way = (isMirrored ? first.right - x : x - first.left) + (pitch - width) / 2
  if (way < 0 || way > cells.length * pitch) return undefined
  return Math.max(step, Math.ceil(way / pitch / step) * step)
}
