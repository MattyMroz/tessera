export type Named = { readonly name: string; readonly disabled: boolean }

export type Typed = { readonly text: string; readonly at: number }

export type Stroke = Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'altKey' | 'metaKey' | 'isComposing'>

export const AXES = ['row', 'column', 'both'] as const

export type Shape = { readonly axis: (typeof AXES)[number] } | { readonly columns: number }

export type Walk = {
  readonly things: readonly Named[]
  readonly at: number
  readonly shape: Shape
  readonly mirrored: boolean
  readonly wraps: boolean
  readonly stroke: Stroke
  readonly typed: Typed
  readonly now: number
  readonly typingPause: number
}

export type Move = { readonly to: number | undefined; readonly typed: Typed }

type Lines = { readonly all: readonly number[]; readonly row: readonly number[]; readonly column: readonly number[] }

export const NOTHING_TYPED: Typed = { text: '', at: Number.NEGATIVE_INFINITY }

export function moveByKey(walk: Walk): Move {
  const { things, at, typed } = walk
  const choose = (order: readonly number[]): number | undefined => {
    const to = order.find((index) => things[index]?.disabled === false)
    return to === at ? undefined : to
  }
  const order = orderByArrow(walk)
  if (order) return { to: choose(order), typed: NOTHING_TYPED }
  const next = readTyped(walk)
  return next ? { to: choose(orderByName(things, at, next.text)), typed: next } : { to: undefined, typed }
}

export function findTabStop(things: readonly Named[], chosen: number): number | undefined {
  const [stop] = [chosen, ...things.keys()].filter((index) => things[index]?.disabled === false)
  return stop
}

function orderByArrow({ things, at, shape, mirrored, wraps, stroke }: Walk): readonly number[] | undefined {
  const { key, ctrlKey, altKey, metaKey } = stroke
  const inGrid = 'columns' in shape
  if (altKey || metaKey || (ctrlKey && !inGrid)) return undefined
  const { all, row, column } = readLines(things.length, at, shape)
  if (key === 'Home') return ctrlKey ? all : row
  if (key === 'End') return (ctrlKey ? all : row).toReversed()
  const isSideways = key === 'ArrowRight' || key === 'ArrowLeft'
  if (ctrlKey || (!isSideways && key !== 'ArrowDown' && key !== 'ArrowUp')) return undefined
  if (!inGrid && shape.axis === (isSideways ? 'column' : 'row')) return undefined
  const line = isSideways ? all : column
  const isForward = isSideways ? (key === 'ArrowRight') !== mirrored : key === 'ArrowDown'
  return startAfter(isForward ? line : line.toReversed(), at, wraps)
}

function readLines(count: number, at: number, shape: Shape): Lines {
  const all = Array.from({ length: count }, (_, index) => index)
  if (!('columns' in shape) || at < 0) return { all, row: all, column: all }
  const { columns } = shape
  return {
    all,
    row: all.filter((index) => Math.floor(index / columns) === Math.floor(at / columns)),
    column: all.filter((index) => index % columns === at % columns),
  }
}

function startAfter(line: readonly number[], at: number, wraps: boolean): readonly number[] {
  const place = line.indexOf(at)
  return [...line.slice(place + 1), ...(wraps ? line.slice(0, Math.max(0, place)) : [])]
}

function readTyped({ stroke, typed, now, typingPause }: Walk): Typed | undefined {
  const { key, ctrlKey, altKey, metaKey, isComposing } = stroke
  const before = now - typed.at > typingPause ? '' : typed.text
  const isLetter = [...key].length === 1 && (key !== ' ' || before !== '')
  if (!isLetter || ctrlKey || altKey || metaKey || isComposing) return undefined
  return { text: before + key.toLocaleLowerCase(), at: now }
}

function orderByName(things: readonly Named[], at: number, text: string): readonly number[] {
  const [first = ''] = text
  const isOneLetter = [...text].every((letter) => letter === first)
  const search = isOneLetter ? first : text
  const start = Math.max(0, isOneLetter ? at + 1 : at)
  const order = things.map((_, index) => (start + index) % things.length)
  return order.filter((index) => things[index]?.name.trim().toLocaleLowerCase().startsWith(search))
}
