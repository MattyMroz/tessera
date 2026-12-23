import type { Area } from './thing'

export type Tone = 'height' | 'gap' | 'line' | 'corner' | 'wrong'

export type Point = {
  readonly x: number
  readonly y: number
}

export type Label = {
  readonly text: string
  readonly tone: Tone
  readonly area: Area
}

export type LabelRequest = {
  readonly text: string
  readonly tone: Tone
  readonly need: 'always' | 'first' | 'once' | 'spare'
  readonly centers: readonly ((width: number) => Point)[]
}

export const LABEL_HEIGHT = 14
const LETTER_WIDTH = 6
const LABEL_SIDE = 4

export function placeLabels(requests: readonly LabelRequest[], obstacles: readonly Area[]): ReadonlyMap<LabelRequest, Label> {
  const placed = new Map<LabelRequest, Label>()
  const firsts = new Set(new Map(requests.toReversed().map((request) => [request.text, request])).values())
  const rankOf = (request: LabelRequest): number => (request.need === 'always' ? 0 : firsts.has(request) ? 1 : 2)
  for (const request of requests.toSorted((one, other) => rankOf(one) - rankOf(other))) {
    const isRepeated = rankOf(request) === 2
    if (isRepeated && request.need === 'once') continue
    const area = findRoom(request, [...placed.values()], obstacles, !isRepeated && request.need !== 'spare')
    if (area) placed.set(request, { text: request.text, tone: request.tone, area })
  }
  return placed
}

function findRoom({ text, centers }: LabelRequest, labels: readonly Label[], obstacles: readonly Area[], isForced: boolean): Area | undefined {
  const areas = centers.map((centerOf) => areaAround(text, centerOf))
  const clear = areas.filter((area) => !labels.some((label) => overlaps(area, label.area)))
  const free = clear.find((area) => !obstacles.some((obstacle) => overlaps(area, obstacle)))
  return free ?? (isForced ? (clear[0] ?? areas[0]) : undefined)
}

function areaAround(text: string, centerOf: (width: number) => Point): Area {
  const width = text.length * LETTER_WIDTH + 2 * LABEL_SIDE
  const { x, y } = centerOf(width)
  return { left: x - width / 2, top: y - LABEL_HEIGHT / 2, right: x + width / 2, bottom: y + LABEL_HEIGHT / 2 }
}

function overlaps(first: Area, second: Area): boolean {
  return first.left < second.right && second.left < first.right && first.top < second.bottom && second.top < first.bottom
}
