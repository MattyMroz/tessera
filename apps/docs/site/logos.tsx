// ── Constants ─────────────────────────────────────────────────────────────────

const GRID = 13
const EARLIER_GRID = 24
const EARLIER_JOINT = 1.4
const ICON_EDGE = 48
const ICON_CORNER = 12
const ICON_MARK = 27
const MARGIN = 2.2
const DIGITS_ABOVE = 1.6
const HAIRLINE = 0.05
const LINE = 0.09
const DOT = 0.14
const SHARED_DOT = 0.28
const WASH = 0.14
const GAP_WASH = 0.45
const DIGIT = 0.85
const TILE_HUE = 'var(--ts-color-code-name)'
const GAP_HUE = 'var(--ts-color-code-number)'

// ── Types ─────────────────────────────────────────────────────────────────────

type Corner = readonly [x: number, y: number, radius: number]

type Tile = readonly Corner[]

type Radii = readonly [topLeft: number, topRight: number, bottomRight: number, bottomLeft: number]

type Point = { readonly x: number; readonly y: number }

type Arc = { readonly from: Point; readonly to: Point; readonly centre: Point; readonly radius: number; readonly hollow: boolean }

export type Shape = { readonly grid: number; readonly tiles: readonly Tile[]; readonly balance?: Point }

type Logo = { readonly id: string; readonly title: string; readonly shape: Shape; readonly good: readonly string[]; readonly bad: readonly string[] }

export type NewLogo = Logo & { readonly idea: string; readonly says: string; readonly joins: string; readonly across: readonly number[]; readonly gap: string; readonly why?: string }

// ── Shapes ────────────────────────────────────────────────────────────────────

const box = (left: number, top: number, right: number, bottom: number, [a, b, c, d]: Radii): Tile => [
  [left, top, a],
  [right, top, b],
  [right, bottom, c],
  [left, bottom, d],
]

const CORNER: Shape = {
  grid: GRID,
  balance: { x: -0.2, y: -0.2 },
  tiles: [
    [[0, 0, 10], [13, 0, 3], [13, 6, 1], [6, 6, 4], [6, 13, 1], [0, 13, 3]],
    box(7, 7, 13, 13, [3, 1, 3, 1]),
  ],
}

const HOLDS_TWO: Shape = {
  grid: GRID,
  tiles: [
    [[0, 0, 6], [7, 0, 1], [7, 6, 3], [13, 6, 1], [13, 13, 6], [6, 13, 1], [6, 7, 3], [0, 7, 1]],
    box(8, 0, 13, 5, [2, 2, 2, 2]),
    box(0, 8, 5, 13, [2, 2, 2, 2]),
  ],
}

const FITTED_T: Shape = {
  grid: GRID,
  balance: { x: 0, y: 0.7 },
  tiles: [
    [[0, 0, 2], [13, 0, 2], [13, 6, 2], [10, 6, 1], [10, 2, 3], [3, 2, 3], [3, 6, 1], [0, 6, 2]],
    box(4, 3, 9, 13, [2, 2, 2, 2]),
  ],
}

const FOUR: Shape = {
  grid: GRID,
  tiles: [
    box(0, 0, 8, 8, [7, 1, 3, 1]),
    box(9, 0, 13, 8, [1, 3, 1, 1]),
    box(0, 9, 8, 13, [1, 1, 1, 3]),
    box(9, 9, 13, 13, [1, 1, 3, 1]),
  ],
}

export const JOINT_T: Shape = {
  grid: EARLIER_GRID,
  tiles: [
    box(1, 1, 23, 8, [5.25, 5.25, EARLIER_JOINT, EARLIER_JOINT]),
    box(1, 10, 11, 23, [EARLIER_JOINT, EARLIER_JOINT, EARLIER_JOINT, 6]),
    box(13, 10, 23, 23, [EARLIER_JOINT, EARLIER_JOINT, 6, EARLIER_JOINT]),
  ],
}

const TWO_TILES: Shape = {
  grid: EARLIER_GRID,
  tiles: [box(1, 2, 23, 9.5, [3.75, 3.75, 3.75, 3.75]), box(8.25, 11.5, 15.75, 23, [EARLIER_JOINT, EARLIER_JOINT, 3.75, 3.75])],
}

export const NEW_LOGOS: readonly NewLogo[] = [
  {
    id: 'H',
    title: 'The corner',
    shape: CORNER,
    across: [6, 1, 6],
    gap: 'M6.5 13V10A3.5 3.5 0 0 1 10 6.5H13',
    idea: 'One tile makes room for another, and the gap stays the same all the way round.',
    says: 'It says that every part of Tessera is cut to fit its neighbour.',
    joins: 'The small tile slides in from the lower right and stops one unit away.',
    why: 'Two shapes, one rule, and it stays clear at 12 px.',
    good: ['The small tile, the gap and the big corner share one centre. The library nests its corners by the same rule.', 'The whole mark is one rounded corner.'],
    bad: ['It has no letter, so at first it needs the name beside it.'],
  },
  {
    id: 'I',
    title: 'One holds two',
    shape: HOLDS_TWO,
    across: [5, 1, 1, 1, 5],
    gap: 'M7.5 0V3A2.5 2.5 0 0 0 10 5.5H13M0 7.5H3A2.5 2.5 0 0 1 5.5 10V13',
    idea: 'A large tile gives up two corners and two small tiles take them.',
    says: 'It says that Tessera makes one whole from parts of different sizes.',
    joins: 'The two small tiles slide in at the same moment, one from each side.',
    good: ['It looks most like a mosaic, and it is not a square.', 'Turned upside down it is the same mark.'],
    bad: ['Some people will see an S before they see the tiles.'],
  },
  {
    id: 'J',
    title: 'A T that fits',
    shape: FITTED_T,
    across: [3, 1, 5, 1, 3],
    gap: 'M3.5 6V5A2.5 2.5 0 0 1 6 2.5H7A2.5 2.5 0 0 1 9.5 5V6',
    idea: 'The stem is a tile of its own, and the bar opens just enough to let it in.',
    says: 'It says that two parts of Tessera fit so closely that you read them as one letter.',
    joins: 'The stem rises into the bar and stops one unit away.',
    good: ['It reads as a T at every size.', 'The round gap shows that the two tiles belong together. In G they only stood next to each other.'],
    bad: ['It is a letter first and a mosaic second.'],
  },
  {
    id: 'K',
    title: 'Four',
    shape: FOUR,
    across: [8, 1, 4],
    gap: 'M8.5 13V-0.5H7A7.5 7.5 0 0 0 -0.5 7V8.5H13',
    idea: 'Four tiles, big, tall, wide and small, close into one, and the gap between them draws a 4.',
    says: 'It says the name itself: tessera is Greek for four.',
    joins: 'The four tiles close in from the corners and the 4 appears when they stop.',
    good: ['The meaning of the name is hidden in it.', 'It goes on from E: one tile cut by a straight gap.'],
    bad: ['Without the story people will ask why there is a 4.', 'At 12 px its smallest tile is less than 4 px wide.'],
  },
]

export const EARLIER_LOGOS: readonly Logo[] = [
  { id: 'E', title: 'The joint', shape: JOINT_T, good: ['Three tiles make one, and the joint between them draws a T.'], bad: ['The T is seen a moment after the tile.'] },
  { id: 'G', title: 'Two tiles', shape: TWO_TILES, good: ['The plainest T: two tiles and the joint between them.'], bad: ['A letter more than a mosaic.'] },
]

// ── Drawings ──────────────────────────────────────────────────────────────────

function arcsOf(tile: Tile): readonly Arc[] {
  return tile.map((corner, at) => {
    const [x, y, radius] = corner
    const [beforeX, beforeY] = tile.at(at - 1) ?? corner
    const [afterX, afterY] = tile.at((at + 1) % tile.length) ?? corner
    const from = { x: x + Math.sign(beforeX - x) * radius, y: y + Math.sign(beforeY - y) * radius }
    const to = { x: x + Math.sign(afterX - x) * radius, y: y + Math.sign(afterY - y) * radius }
    const centre = { x: from.x + to.x - x, y: from.y + to.y - y }
    return { from, to, centre, radius, hollow: (x - beforeX) * (afterY - y) < (y - beforeY) * (afterX - x) }
  })
}

function outline(tiles: readonly Tile[]): string {
  return tiles
    .map((tile) => {
      const steps = arcsOf(tile).map(({ from, to, radius, hollow }, at) => `${at === 0 ? 'M' : 'L'}${from.x} ${from.y}A${radius} ${radius} 0 0 ${hollow ? 0 : 1} ${to.x} ${to.y}`)
      return `${steps.join('')}Z`
    })
    .join('')
}

export function Mark({ shape }: { readonly shape: Shape }) {
  return (
    <svg viewBox={`0 0 ${shape.grid} ${shape.grid}`} fill="currentColor" aria-hidden="true" className="size-full">
      <path d={outline(shape.tiles)} />
    </svg>
  )
}

export function AppIcon({ shape }: { readonly shape: Shape }) {
  const unit = ICON_MARK / shape.grid
  const inset = (ICON_EDGE - ICON_MARK) / 2
  const { x, y } = shape.balance ?? { x: 0, y: 0 }
  return (
    <svg viewBox={`0 0 ${ICON_EDGE} ${ICON_EDGE}`} aria-hidden="true" className="size-full">
      <path d={outline([box(0, 0, ICON_EDGE, ICON_EDGE, [ICON_CORNER, ICON_CORNER, ICON_CORNER, ICON_CORNER])])} fill="currentColor" />
      <path d={outline(shape.tiles)} transform={`translate(${inset + x * unit} ${inset + y * unit}) scale(${unit})`} fill="var(--ts-color-background)" />
    </svg>
  )
}

export function Construction({ logo: { shape, across, gap } }: { readonly logo: NewLogo }) {
  const { grid, tiles } = shape
  const view = grid + MARGIN * 2
  const rules = Array.from({ length: grid + 1 }, (_, at) => `M${at} 0V${grid}M0 ${at}H${grid}`).join('')
  const arcs = tiles.flatMap(arcsOf)
  const circles = new Map(arcs.map((arc) => [`${arc.centre.x} ${arc.centre.y} ${arc.radius}`, arc]))
  const shared = arcs.filter(({ hollow }) => hollow).map(({ centre }) => centre)
  const starts = across.map((_, at) => across.slice(0, at).reduce((sum, size) => sum + size, 0))
  return (
    <svg viewBox={`${-MARGIN} ${-MARGIN} ${view} ${view}`} fill="none" aria-hidden="true" className="size-full">
      <path d={rules} stroke="var(--ts-color-separator)" strokeWidth={HAIRLINE} />
      <path d={outline(tiles)} fill="currentColor" fillOpacity={WASH} />
      <path d={gap} stroke={GAP_HUE} strokeOpacity={GAP_WASH} strokeWidth={1} />
      {[...circles].map(([key, { centre, radius, hollow }]) => (
        <g key={key}>
          <circle cx={centre.x} cy={centre.y} r={radius} stroke={hollow ? GAP_HUE : TILE_HUE} strokeWidth={LINE} />
          <circle cx={centre.x} cy={centre.y} r={DOT} fill={TILE_HUE} />
        </g>
      ))}
      {shared.map(({ x, y }) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={SHARED_DOT} fill={GAP_HUE} />
      ))}
      {across.map((size, at) => (
        <text
          key={starts[at]}
          x={(starts[at] ?? 0) + size / 2}
          y={-DIGITS_ABOVE}
          fill="var(--ts-color-secondary-label)"
          fontFamily="var(--ts-type-family-mono)"
          fontSize={DIGIT}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {size}
        </text>
      ))}
    </svg>
  )
}

export function radiiOf({ tiles }: Shape): readonly number[] {
  return [...new Set(tiles.flat().map(([, , radius]) => radius))].sort((a, b) => a - b)
}
