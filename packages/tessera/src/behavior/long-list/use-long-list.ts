import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { findScroll } from '../keep-in-view'
import { findRow, findShown, listRows, placeRows, type PlacedRow, type RowCount, type RowSizes, type Shown } from './place-rows'

export type LongList = { readonly count: RowCount; readonly scroller: RefObject<HTMLElement | null> }

type LongRows = {
  readonly ruler: RefObject<HTMLSpanElement | null>
  readonly rows: readonly PlacedRow[]
  readonly rest: number
  readonly reveal: (index: number) => void
}

type Watch = { readonly onSize: () => void; readonly onMove: () => void; readonly onFocus: (thing: Element | undefined) => void }

const BEFORE_MEASURE: Shown = { first: 0, last: 29 }
const ENOUGH = 1
const SPARE = 1.5
const PIXEL = 1

export function useLongList({ count, scroller }: LongList): LongRows {
  const ruler = useRef<HTMLSpanElement>(null)
  const [written, setWritten] = useState('')
  const [shown, setShown] = useState(BEFORE_MEASURE)
  const [kept, setKept] = useState<number>()
  const sizes = readSizes(written)
  const starts = sizes ? placeRows(count, sizes) : []
  const rows = listRows(count, starts, shown, kept)

  const follow = (): void => {
    const [view, list] = [scroller.current, ruler.current]
    if (!view || !list || !sizes) return
    const [from, room] = [view.getBoundingClientRect().top - list.getBoundingClientRect().top, view.clientHeight]
    const needed = findShown(count, starts, from - room * ENOUGH, from + room * (1 + ENOUGH))
    if (needed.first >= shown.first && needed.last <= shown.last) return
    setShown(findShown(count, starts, from - room * SPARE, from + room * (1 + SPARE)))
  }

  const reveal = (index: number): void => {
    const [view, list, start] = [scroller.current, ruler.current, starts[index]]
    if (!view || !list || !sizes || start === undefined) return
    const top = list.getBoundingClientRect().top - view.getBoundingClientRect().top + start
    const end = top + (starts[index + 1] ?? 0) - start - sizes.seam
    view.scrollTop += findScroll({ start: top, end }, { start: 0, end: view.clientHeight }, sizes.near)
    flushSync(follow)
  }

  const catchUp = useEffectEvent(follow)
  useLayoutEffect(() => catchUp(), [count, written])
  useWatch(scroller, ruler, {
    onSize: () => setWritten(ruler.current ? getComputedStyle(ruler.current).gridTemplateRows : ''),
    onMove: follow,
    onFocus: (thing) => {
      const list = ruler.current
      setKept(thing && list ? findRow(starts, thing.getBoundingClientRect().top - list.getBoundingClientRect().top + PIXEL) : undefined)
    },
  })

  return { ruler, rows, rest: (starts.at(-1) ?? 0) - (starts[(rows.at(-1)?.index ?? -1) + 1] ?? 0), reveal }
}

function useWatch(scroller: RefObject<HTMLElement | null>, ruler: RefObject<HTMLElement | null>, { onSize, onMove, onFocus }: Watch): void {
  const measure = useEffectEvent(onSize)
  const follow = useEffectEvent(onMove)
  const keep = useEffectEvent(onFocus)

  useLayoutEffect(() => measure(), [])
  useEffect(() => {
    const [view, list] = [scroller.current, ruler.current]
    const host = list?.parentElement
    if (!view || !list || !host) return undefined
    const leave = new AbortController()
    const findKept = (thing: EventTarget | null): Element | undefined => (thing instanceof Element && thing !== host && host.contains(thing) ? thing : undefined)
    const resize = new ResizeObserver(() => {
      flushSync(() => measure())
      flushSync(() => follow())
    })
    resize.observe(view)
    resize.observe(list)
    view.addEventListener('scroll', () => flushSync(() => follow()), { signal: leave.signal })
    host.addEventListener('focusin', ({ target }) => keep(findKept(target)), { signal: leave.signal })
    host.addEventListener('focusout', ({ relatedTarget }) => keep(findKept(relatedTarget)), { signal: leave.signal })
    return () => {
      leave.abort()
      resize.disconnect()
    }
  }, [scroller, ruler])
}

function readSizes(written: string): RowSizes | undefined {
  const [line, lines, bar, near, seam] = written.split(' ').map(Number.parseFloat)
  if (line === undefined || lines === undefined || bar === undefined || near === undefined || seam === undefined) return undefined
  return { line, lines, bar, near, seam }
}
