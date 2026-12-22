import { zoomOf } from '../paint'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Point = { readonly x: number; readonly y: number }

export type Corner = {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
  readonly radius: number
  readonly power: number
  readonly zoom: number
}

// ── Readings ──────────────────────────────────────────────────────────────────

const CIRCLE = 2
const SUPERELLIPSE = /superellipse\((-?[\d.]+)\)/

function powerOf(shape: string): number {
  if (shape === 'squircle') return CIRCLE ** 2
  const exponent = SUPERELLIPSE.exec(shape)?.[1]
  return exponent === undefined ? CIRCLE : CIRCLE ** Number(exponent)
}

export function cornerOf(element: Element, host: Element): Corner {
  const box = element.getBoundingClientRect()
  const origin = host.getBoundingClientRect()
  const style = getComputedStyle(element)
  const zoom = zoomOf(element)
  return {
    x: box.left - origin.left,
    y: box.top - origin.top,
    width: box.width,
    height: box.height,
    radius: Math.min(Number.parseFloat(style.borderTopLeftRadius) * zoom, box.width / 2, box.height / 2),
    power: powerOf(style.getPropertyValue('corner-top-left-shape')),
    zoom,
  }
}

export function pixelsOf(element: Element, name: string): number {
  return Number.parseFloat(getComputedStyle(element).getPropertyValue(name))
}

// ── Geometry ──────────────────────────────────────────────────────────────────

const POINTS = 96

export function centerOf({ x, y, radius }: Corner): Point {
  return { x: x + radius, y: y + radius }
}

export function closedCurve(center: Point, radius: number, power: number): string {
  const points = Array.from({ length: POINTS }, (_, index) => {
    const angle = (index / POINTS) * 2 * Math.PI
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
    const x = center.x + Math.sign(cos) * Math.abs(cos) ** (2 / power) * radius
    const y = center.y + Math.sign(sin) * Math.abs(sin) ** (2 / power) * radius
    return `${x.toFixed(2)} ${y.toFixed(2)}`
  })
  return `M${points.join('L')}Z`
}

export function shown(pixels: number): string {
  return String(Number(pixels.toFixed(1)))
}
