export type Box = { readonly left: number; readonly right: number; readonly top: number; readonly bottom: number }

export type Shape = Box & { readonly corner: number }

export function joinLines(pieces: readonly Box[]): readonly Box[] {
  return pieces.reduce<readonly Box[]>((lines, piece) => {
    const line = lines.at(-1)
    const middle = (piece.top + piece.bottom) / 2
    if (!line || middle < line.top || middle > line.bottom) return [...lines, piece]
    return [...lines.slice(0, -1), { ...line, left: Math.min(line.left, piece.left), right: Math.max(line.right, piece.right) }]
  }, [])
}

export function cutTo(box: Box, window: Box): Box {
  return {
    left: Math.max(box.left, window.left),
    right: Math.min(box.right, window.right),
    top: Math.max(box.top, window.top),
    bottom: Math.min(box.bottom, window.bottom),
  }
}

export function toLocal({ corner, ...box }: Shape, origin: Pick<Box, 'left' | 'top'>, scale: number): Shape {
  return {
    left: (box.left - origin.left) / scale,
    right: (box.right - origin.left) / scale,
    top: (box.top - origin.top) / scale,
    bottom: (box.bottom - origin.top) / scale,
    corner,
  }
}

export function isSeen({ left, right, top, bottom }: Box): boolean {
  return right > left && bottom > top
}

export function measureAll(boxes: readonly Box[]): Box {
  return {
    left: Math.min(...boxes.map(({ left }) => left)),
    right: Math.max(...boxes.map(({ right }) => right)),
    top: Math.min(...boxes.map(({ top }) => top)),
    bottom: Math.max(...boxes.map(({ bottom }) => bottom)),
  }
}

export function writePath(shapes: readonly Shape[], origin: Pick<Box, 'left' | 'top'>): string {
  return shapes.map((shape) => writeShape(shape, origin)).join('')
}

function writeShape({ corner, ...box }: Shape, origin: Pick<Box, 'left' | 'top'>): string {
  const [left, right] = [box.left - origin.left, box.right - origin.left]
  const [top, bottom] = [box.top - origin.top, box.bottom - origin.top]
  const bend = Math.min(corner, (right - left) / 2, (bottom - top) / 2)
  const points = [
    [left + bend, top],
    [right - bend, top],
    [right, top + bend],
    [right, bottom - bend],
    [right - bend, bottom],
    [left + bend, bottom],
    [left, bottom - bend],
    [left, top + bend],
    [left + bend, top],
  ].map((point) => point.map(round).join(' '))
  return points.map((point, index) => (index === 0 ? `M${point}` : index % 2 === 1 ? `L${point}` : `A${round(bend)} ${round(bend)} 0 0 1 ${point}`)).join('') + 'Z'
}

function round(length: number): number {
  return Number(length.toFixed(2))
}
