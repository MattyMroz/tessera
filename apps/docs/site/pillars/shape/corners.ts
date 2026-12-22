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
  const zoom = box.width / Number.parseFloat(style.width) || 1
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

export type Arc = { readonly center: Point; readonly radius: number; readonly power: number }

const ENDS = [
  { corner: 'top-left', right: false, bottom: false },
  { corner: 'top-right', right: true, bottom: false },
  { corner: 'bottom-left', right: false, bottom: true },
  { corner: 'bottom-right', right: true, bottom: true },
] as const

export function arcsOf(element: Element, host: Element): readonly Arc[] {
  const { x, y, width, height, zoom } = cornerOf(element, host)
  const style = getComputedStyle(element)
  return ENDS.map(({ corner, right, bottom }) => {
    const radius = Math.min(Number.parseFloat(style.getPropertyValue(`border-${corner}-radius`)) * zoom, width / 2, height / 2)
    return {
      center: { x: right ? x + width - radius : x + radius, y: bottom ? y + height - radius : y + radius },
      radius,
      power: powerOf(style.getPropertyValue(`corner-${corner}-shape`)),
    }
  })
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

export function outlineOf({ x, y, width, height, radius, power }: Omit<Corner, 'zoom'>): string {
  const places = [
    { x: x + width - radius, y: y + height - radius },
    { x: x + radius, y: y + height - radius },
    { x: x + radius, y: y + radius },
    { x: x + width - radius, y: y + radius },
  ]
  const steps = POINTS / places.length
  const points = places.flatMap((center, quarter) =>
    Array.from({ length: steps + 1 }, (_, index) => {
      const angle = ((quarter + index / steps) * Math.PI) / 2
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
      const across = center.x + Math.sign(cos) * Math.abs(cos) ** (2 / power) * radius
      const down = center.y + Math.sign(sin) * Math.abs(sin) ** (2 / power) * radius
      return `${across.toFixed(2)} ${down.toFixed(2)}`
    }),
  )
  return `M${points.join('L')}Z`
}

export function shown(pixels: number): string {
  return String(Number(pixels.toFixed(1)))
}
