import type { Corners } from './thing'

export const NO_CORNERS: Corners = { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 }

export function fitCorners({ topLeft, topRight, bottomRight, bottomLeft }: Corners, width: number, height: number, curve: number): Corners {
  const sides = [width / (topLeft + topRight), width / (bottomLeft + bottomRight), height / (topLeft + bottomLeft), height / (topRight + bottomRight)]
  const share = Math.min(1, ...sides) / curve
  return { topLeft: topLeft * share, topRight: topRight * share, bottomRight: bottomRight * share, bottomLeft: bottomLeft * share }
}

export function readCorners(element: Element, { width, height }: DOMRect): Corners {
  const style = getComputedStyle(element)
  const shape = style.getPropertyValue('corner-top-left-shape')
  const curve = shape === '' || shape === 'round' ? 1 : Number(style.getPropertyValue('--ts-shape-curve') || 1)
  const read = (written: string): number => (parseFloat(written) * (written.endsWith('%') ? width / 100 : 1))
  const written = {
    topLeft: read(style.borderTopLeftRadius),
    topRight: read(style.borderTopRightRadius),
    bottomRight: read(style.borderBottomRightRadius),
    bottomLeft: read(style.borderBottomLeftRadius),
  }
  return fitCorners(written, width, height, curve)
}
