import type { ContentLine, Drawing } from './measure'
import type { Circle } from './measure-corners'
import type { Gap } from './measure-gaps'
import type { Height } from './measure-heights'
import { LABEL_HEIGHT, placeLabels, type Label, type LabelRequest, type Tone } from './place-labels'
import type { Area } from './thing'

export type Stroke = {
  readonly from: readonly [number, number]
  readonly to: readonly [number, number]
  readonly tone: Tone
  readonly look: 'plain' | 'faint' | 'dashed'
}

export type Band = {
  readonly area: Area
  readonly tone: Tone
}

export type Picture = {
  readonly bands: readonly Band[]
  readonly strokes: readonly Stroke[]
  readonly circles: readonly Circle[]
  readonly labels: readonly Label[]
}

type Marks = {
  readonly strokes: readonly Stroke[]
  readonly request: LabelRequest
}

const AWAY = 6
const TICK = 3
const LABEL_AWAY = AWAY + LABEL_HEIGHT / 2

export function layOut({ lines, heights, gaps, circles }: Drawing, obstacles: readonly Area[]): Picture {
  const marks = [...heights.map(markHeight), ...lines.flatMap(markPad)]
  const labels = placeLabels([...marks.map(({ request }) => request), ...gaps.map(askGap)], obstacles)
  const drawn = marks.filter(({ request }) => request.need !== 'spare' || labels.has(request))
  return {
    bands: gaps.map(({ area, name }) => ({ area, tone: name === undefined ? 'wrong' : 'gap' })),
    strokes: [...drawn.flatMap(({ strokes }) => strokes), ...lines.map(drawLine)],
    circles,
    labels: [...labels.values()],
  }
}

function markHeight({ area, around, size, name, isNested, isTall }: Height): Marks {
  const { left, top, right, bottom } = area
  const isWrong = name === undefined && !isTall
  const tone = isWrong ? 'wrong' : 'height'
  const x = isNested ? around.right + AWAY : left - AWAY
  const middle = { x: (left + right) / 2, y: (top + bottom) / 2 }
  const beside = (width: number) => ({ x: isNested ? x + AWAY + width / 2 : x - AWAY - width / 2, y: middle.y })
  const others = [
    (width: number) => ({ x: right + 2 * AWAY + width / 2, y: middle.y }),
    () => ({ x: middle.x, y: top - LABEL_AWAY }),
    () => ({ x: middle.x, y: bottom + LABEL_AWAY }),
  ]
  return {
    strokes: [
      { from: [x, top], to: [x, bottom], tone, look: 'plain' },
      ...[top, bottom].flatMap((y): readonly Stroke[] => [
        { from: [x - TICK, y], to: [x + TICK, y], tone, look: 'plain' },
        { from: [x, y], to: [isNested ? right : right + AWAY, y], tone, look: 'faint' },
      ]),
    ],
    request: {
      text: isTall && name === undefined ? write(size) : describe(name, size),
      tone,
      need: isWrong ? 'always' : isNested ? 'spare' : 'first',
      centers: isNested ? [beside] : [beside, ...others],
    },
  }
}

function markPad({ x, edge, top }: ContentLine): readonly Marks[] {
  if (x < edge) return []
  const y = top - AWAY
  const strokes: readonly Stroke[] = [
    { from: [edge, y], to: [x, y], tone: 'line', look: 'plain' },
    { from: [edge, y - TICK], to: [edge, y + TICK], tone: 'line', look: 'plain' },
  ]
  return [{ strokes, request: { text: describe('pad', x - edge), tone: 'line', need: 'first', centers: [() => ({ x: (edge + x) / 2, y: y - LABEL_AWAY })] } }]
}

function drawLine({ x, top, bottom }: ContentLine): Stroke {
  return { from: [x, top - 2 * AWAY], to: [x, bottom + AWAY], tone: 'line', look: 'dashed' }
}

function askGap({ axis, area, around, size, name, isInner }: Gap): LabelRequest {
  const [x, y] = [(area.left + area.right) / 2, (area.top + area.bottom) / 2]
  const inside = axis === 'y' && size > LABEL_HEIGHT ? [() => ({ x, y })] : []
  const outside =
    axis === 'x'
      ? [() => ({ x, y: around.bottom + LABEL_AWAY }), () => ({ x, y: around.top - LABEL_AWAY })]
      : [(width: number) => ({ x: around.right + AWAY + width / 2, y }), (width: number) => ({ x: around.left - AWAY - width / 2, y })]
  const isWrong = name === undefined
  return { text: describe(name, size), tone: isWrong ? 'wrong' : 'gap', need: isWrong ? 'always' : isInner ? 'once' : 'first', centers: [...inside, ...outside] }
}

function describe(name: string | undefined, size: number): string {
  return `${name ?? 'no name'} ${write(size)}`
}

function write(size: number): string {
  return String(Number(size.toFixed(1)))
}
