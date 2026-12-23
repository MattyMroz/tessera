import { areaOf, findName, isSame, splitLines, type Area, type Thing } from './thing'

export type Gap = {
  readonly axis: 'x' | 'y'
  readonly area: Area
  readonly around: Area
  readonly size: number
  readonly name: string | undefined
  readonly isInner: boolean
}

type Measured = Pick<Gap, 'axis' | 'area' | 'around'>

export function measureGaps(container: Thing, control: Area | undefined): readonly Gap[] {
  const lines = splitLines(container.inside.filter(({ isFloating }) => !isFloating))
  const nameAll = (isPushed: boolean, { axis, area, around }: Measured): readonly Gap[] =>
    nameGap(container, isPushed, { axis, area, around: control ?? around, isInner: control !== undefined })
  return [...lines.flatMap((line) => measureLine(line, nameAll)), ...measureBetween(container, lines, nameAll)]
}

type NameGap = (isPushed: boolean, measured: Measured) => readonly Gap[]

function measureLine(line: readonly Thing[], name: NameGap): readonly Gap[] {
  return line.flatMap((thing, index) => {
    const [previous] = line.slice(0, index).toSorted((first, second) => second.area.right - first.area.right)
    if (!previous) return []
    const area = {
      left: previous.area.right,
      top: Math.max(previous.area.top, thing.area.top),
      right: thing.area.left,
      bottom: Math.min(previous.area.bottom, thing.area.bottom),
    }
    return name(thing.isPushed || previous.isPushed, { axis: 'x', area, around: areaOf(line) })
  })
}

function measureBetween(container: Thing, lines: readonly (readonly Thing[])[], name: NameGap): readonly Gap[] {
  return lines.slice(1).flatMap((line, index) => {
    const [above, below] = [areaOf(lines[index] ?? line), areaOf(line)]
    const shared = { left: Math.max(above.left, below.left), right: Math.min(above.right, below.right) }
    const width = shared.left < shared.right ? shared : { left: Math.min(above.left, below.left), right: Math.max(above.right, below.right) }
    const isPushed = line.some((thing) => thing.isPushed)
    return name(isPushed, { axis: 'y', area: { ...width, top: above.bottom, bottom: below.top }, around: container.area })
  })
}

function nameGap({ kind, gap, sizes }: Thing, isPushed: boolean, measured: Measured & Pick<Gap, 'isInner'>): readonly Gap[] {
  const { axis, area } = measured
  const size = axis === 'x' ? area.right - area.left : area.bottom - area.top
  if (size < 0 || isSame(size, 0)) return []
  const name = findName(size, sizes.gaps, gap ?? (kind === 'surface' ? 'pad' : undefined))
  const usual = sizes.gaps.find((named) => named.name === gap)?.size ?? 0
  const isFree = size > Math.max(...sizes.gaps.map((named) => named.size)) || (isPushed && size > usual)
  return name === undefined && isFree ? [] : [{ ...measured, size, name }]
}
