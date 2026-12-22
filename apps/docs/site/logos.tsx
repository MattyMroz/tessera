// ── Constants ─────────────────────────────────────────────────────────────────

const GRID = 24
const JOINT = 1.4
const ROUND = 6
const SHOULDER = 5.25
const ICON_EDGE = 48
const ICON_CORNER = 12
const ICON_SCALE = 1.2

// ── Types ─────────────────────────────────────────────────────────────────────

type Corners = readonly [topLeft: number, topRight: number, bottomRight: number, bottomLeft: number]

type Tile = readonly [left: number, top: number, right: number, bottom: number, corners: Corners]

export type Shape = readonly Tile[]

// ── Shapes ────────────────────────────────────────────────────────────────────

export const JOINT_T: Shape = [
  [1, 1, 23, 8, [SHOULDER, SHOULDER, JOINT, JOINT]],
  [1, 10, 11, 23, [JOINT, JOINT, JOINT, ROUND]],
  [13, 10, 23, 23, [JOINT, JOINT, ROUND, JOINT]],
]

const PINWHEEL: Shape = [
  [1, 1, 14, 8, [SHOULDER, JOINT, JOINT, JOINT]],
  [16, 1, 23, 14, [JOINT, SHOULDER, JOINT, JOINT]],
  [10, 16, 23, 23, [JOINT, JOINT, SHOULDER, JOINT]],
  [1, 10, 8, 23, [JOINT, JOINT, JOINT, SHOULDER]],
  [10, 10, 14, 14, [2, 2, 2, 2]],
]

const TWO_TILES: Shape = [
  [1, 2, 23, 9.5, [3.75, 3.75, 3.75, 3.75]],
  [8.25, 11.5, 15.75, 23, [JOINT, JOINT, 3.75, 3.75]],
]

export const LOGOS = [
  { id: 'E', title: 'The joint', shape: JOINT_T, good: 'Three tiles make one, and the joint between them draws a T.', bad: 'The T is seen a moment after the tile.', pick: true },
  { id: 'F', title: 'Pinwheel', shape: PINWHEEL, good: 'Four tiles turn around a small one, as in an old floor.', bad: 'At 16 px the middle tile is a dot.', pick: false },
  { id: 'G', title: 'Two tiles', shape: TWO_TILES, good: 'The plainest T: two tiles and the joint between them.', bad: 'A letter more than a mosaic.', pick: false },
] as const

// ── Drawings ──────────────────────────────────────────────────────────────────

function outline([left, top, right, bottom, [a, b, c, d]]: Tile): string {
  const arc = (radius: number, x: number, y: number): string => `A${radius} ${radius} 0 0 1 ${x} ${y}`
  return [
    `M${left + a} ${top}H${right - b}`,
    arc(b, right, top + b),
    `V${bottom - c}`,
    arc(c, right - c, bottom),
    `H${left + d}`,
    arc(d, left, bottom - d),
    `V${top + a}`,
    arc(a, left + a, top),
    'Z',
  ].join('')
}

function placed([left, top, right, bottom, [a, b, c, d]]: Tile): Tile {
  const at = (value: number): number => ICON_EDGE / 2 + (value - GRID / 2) * ICON_SCALE
  return [at(left), at(top), at(right), at(bottom), [a * ICON_SCALE, b * ICON_SCALE, c * ICON_SCALE, d * ICON_SCALE]]
}

export function Mark({ shape }: { readonly shape: Shape }) {
  return (
    <svg viewBox={`0 0 ${GRID} ${GRID}`} fill="currentColor" aria-hidden="true" className="size-full">
      <path d={shape.map(outline).join('')} />
    </svg>
  )
}

export function AppIcon({ shape }: { readonly shape: Shape }) {
  const edge: Tile = [0, 0, ICON_EDGE, ICON_EDGE, [ICON_CORNER, ICON_CORNER, ICON_CORNER, ICON_CORNER]]
  return (
    <svg viewBox={`0 0 ${ICON_EDGE} ${ICON_EDGE}`} fill="currentColor" aria-hidden="true" className="size-full">
      <path fillRule="evenodd" d={[edge, ...shape.map(placed)].map(outline).join('')} />
    </svg>
  )
}
