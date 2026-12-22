import type { Point } from './corners'

// ── Types ─────────────────────────────────────────────────────────────────────

export type FolderPlan = {
  readonly radius: number
  readonly line: number
  readonly away: number
  readonly tab: { readonly width: number; readonly height: number }
  readonly sheet: { readonly width: number; readonly height: number }
}

export type FolderShape = {
  readonly middle: number
  readonly reach: number
  readonly rise: number
  readonly sink: number
  readonly left: Point
  readonly right: Point
  readonly corner: Point
  readonly touch: Point | undefined
  readonly body: string
  readonly rightFoot: string
  readonly leftFoot: string
  readonly outline: string
}

// ── Geometry ──────────────────────────────────────────────────────────────────

const place = (x: number, y: number): string => `${x.toFixed(3)} ${y.toFixed(3)}`

export function folderOf({ radius, line, away, tab, sheet }: FolderPlan): FolderShape {
  const half = line / 2
  const middle = radius - half
  const reach = radius + radius - line
  const near = away < reach
  const rise = near ? Math.sqrt(away * (reach + reach - away)) : reach
  const sink = reach - rise

  const right: Point = { x: away + tab.width - line + radius, y: line - radius }
  const left: Point = { x: away + line - radius, y: line - radius + sink }
  const corner: Point = { x: radius, y: radius }
  const touch = near ? { x: (left.x + corner.x) / 2, y: (left.y + corner.y) / 2 } : undefined

  const [start, end, top] = [away + half, away + tab.width - half, half - tab.height]
  const [side, far, floor] = [half, sheet.width - half, sheet.height - half]
  const arc = (x: number, y: number, turn: 0 | 1 = 1): string => `A${middle} ${middle} 0 0 ${turn} ${place(x, y)}`

  const roof = `M${place(start, top + middle)}${arc(start + middle, top)}L${place(end - middle, top)}${arc(end, top + middle)}`
  const walls = `${arc(far, radius)}L${place(far, sheet.height - radius)}${arc(sheet.width - radius, floor)}L${place(radius, floor)}${arc(side, sheet.height - radius)}`
  const ground = `L${place(sheet.width - radius, half)}${walls}L${place(side, radius)}`
  const footOfRight = `L${place(end, right.y)}${arc(right.x, half, 0)}`
  const footOfLeft = touch ? `${arc(touch.x, touch.y)}${arc(start, left.y, 0)}Z` : `${arc(radius, half)}L${place(left.x, half)}${arc(start, left.y, 0)}Z`

  return {
    middle,
    reach,
    rise,
    sink,
    left,
    right,
    corner,
    touch,
    body: `${roof}L${place(end, half)}${ground}${arc(radius, half)}L${place(start, half)}Z`,
    rightFoot: `M${place(end, right.y)}${arc(right.x, half, 0)}L${place(end, half)}Z`,
    leftFoot: `M${place(start, left.y)}${arc(left.x, half + sink)}L${place(start, half + sink)}Z`,
    outline: `${roof}${footOfRight}${ground}${footOfLeft}`,
  }
}
