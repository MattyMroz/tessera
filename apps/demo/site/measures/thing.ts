export type Area = {
  readonly left: number
  readonly top: number
  readonly right: number
  readonly bottom: number
}

export type Corners = {
  readonly topLeft: number
  readonly topRight: number
  readonly bottomRight: number
  readonly bottomLeft: number
}

export type NamedSize = {
  readonly name: string
  readonly size: number
}

export type Sizes = {
  readonly heights: readonly NamedSize[]
  readonly gaps: readonly NamedSize[]
  readonly pad: number
}

export type Thing = {
  readonly kind: string
  readonly area: Area
  readonly corners: Corners
  readonly sizes: Sizes
  readonly gap: string | undefined
  readonly isFloating: boolean
  readonly isPushed: boolean
  readonly isTall: boolean
  readonly inside: readonly Thing[]
}

const TOLERANCE = 0.25

export function isSame(first: number, second: number): boolean {
  return Math.abs(first - second) < TOLERANCE
}

export function findName(size: number, names: readonly NamedSize[], wanted?: string): string | undefined {
  const fitting = names.filter((named) => isSame(named.size, size)).map(({ name }) => name)
  return fitting.find((name) => name === wanted) ?? fitting[0]
}

export function joinAreas(areas: readonly Area[]): Area {
  return {
    left: Math.min(...areas.map(({ left }) => left)),
    top: Math.min(...areas.map(({ top }) => top)),
    right: Math.max(...areas.map(({ right }) => right)),
    bottom: Math.max(...areas.map(({ bottom }) => bottom)),
  }
}

export function areaOf(things: readonly Thing[]): Area {
  return joinAreas(things.map(({ area }) => area))
}

export function splitLines(things: readonly Thing[]): readonly (readonly Thing[])[] {
  const lines: Thing[][] = []
  for (const thing of things.toSorted((first, second) => first.area.top - second.area.top)) {
    const line = lines.at(-1)
    if (line && standsIn(thing.area, areaOf(line))) line.push(thing)
    else lines.push([thing])
  }
  return lines.map((line) => line.toSorted((first, second) => first.area.left - second.area.left))
}

function standsIn(area: Area, line: Area): boolean {
  const shared = Math.min(area.bottom, line.bottom) - Math.max(area.top, line.top)
  return shared > Math.min(area.bottom - area.top, line.bottom - line.top) / 2
}
