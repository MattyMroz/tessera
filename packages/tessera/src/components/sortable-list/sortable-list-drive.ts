import { followDrags, type Drag } from '../../behavior/drag'
import { writeInstance } from '../../parts/instance'
import { MILLISECONDS_PER_SECOND, readMotion } from '../../sliding/motion'
import { jumped, moved, placeAt, placeShift, pullAt, pulledTo, reachOf, shiftOf, wayTo, within, type Place } from './sortable-list-places'

// ── Constants ─────────────────────────────────────────────────────────────────

const ROW = ":scope > [data-slot='row']"
const TILE = ":scope > [data-slot='tile']"
const NUMBER = ":scope > [data-slot='number']"
const HANDLE = "[data-slot='handle']"
const SORTING = 'data-sorting'
const STILL = 'data-still'
const LIFTED = 'data-lifted'
const FIRST = 'data-first'
const LAST = 'data-last'
const SCROLLS = /auto|scroll/
const SETTLED = 0.5
const PULL = 900

// ── Types ─────────────────────────────────────────────────────────────────────

export type SortableNews = 'lifted' | 'moved' | 'dropped' | 'cancelled'

export type SortableHost = {
  readonly drop: (from: number, to: number) => void
  readonly say: (news: SortableNews, index: number, place: number) => void
}

export type SortableDrive = { settle(): void; disconnect(): void }

type Parts = { readonly id: string; readonly row: HTMLElement; readonly tile: HTMLElement; readonly number: HTMLElement | null }

type Tops = ReadonlyMap<string, number>

type Grip = { readonly rows: readonly Parts[]; readonly own: Parts; readonly places: readonly Place[]; readonly from: number; readonly by: 'pointer' | 'keys'; to: number }

type View = { readonly element: Element; readonly top: number; readonly bottom: number }

// ── Rows ──────────────────────────────────────────────────────────────────────

function rowsIn(list: HTMLElement): Parts[] {
  return [...list.querySelectorAll<HTMLElement>(ROW)].flatMap((row) => {
    const tile = row.querySelector<HTMLElement>(TILE)
    return tile ? [{ id: row.dataset.id ?? '', row, tile, number: row.querySelector<HTMLElement>(NUMBER) }] : []
  })
}

function sameOrder(one: readonly string[], other: readonly string[]): boolean {
  return one.length === other.length && one.every((id, index) => id === other[index])
}

function wayOf(tile: HTMLElement): number {
  return Number.parseFloat(getComputedStyle(tile).translate.split(' ')[1] ?? '') || 0
}

function handleOf(target: EventTarget | null): HTMLButtonElement | null {
  return target instanceof Element ? target.closest<HTMLButtonElement>(HANDLE) : null
}

function viewOf(list: HTMLElement): View {
  for (let element = list.parentElement; element; element = element.parentElement) {
    if (!SCROLLS.test(getComputedStyle(element).overflowY) || element.scrollHeight <= element.clientHeight) continue
    const { top, bottom } = element.getBoundingClientRect()
    return { element, top: Math.max(0, top), bottom: Math.min(window.innerHeight, bottom) }
  }
  return { element: list.ownerDocument.documentElement, top: 0, bottom: window.innerHeight }
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function connectSortable(list: HTMLElement, host: SortableHost): SortableDrive {
  let grip: Grip | undefined
  let order: readonly string[] = []
  let known: Tops = new Map()
  let left: { readonly tops: Tops; readonly id: string } | undefined

  const topsOf = (rows: readonly Parts[], part: 'row' | 'tile'): Tops => {
    const { top } = list.getBoundingClientRect()
    return new Map(rows.map((parts) => [parts.id, parts[part].getBoundingClientRect().top - top]))
  }

  const remember = (rows: readonly Parts[]): void => {
    order = rows.map(({ id }) => id)
    known = topsOf(rows, 'row')
  }

  const push = (element: HTMLElement | null, way: number): void => {
    if (element) writeInstance(element, { '--ts-i-y': `${way}px` })
  }

  // ── Grip ────────────────────────────────────────────────────────────────────

  const say = ({ by, from }: Grip, news: SortableNews, place: number): void => {
    if (by === 'keys') host.say(news, from, place)
  }

  const show = ({ rows, places, from }: Grip, to: number): void => {
    const standing = moved(rows, from, to)
    rows.forEach(({ row, tile, number }, index) => {
      if (index !== from) push(tile, shiftOf(places, index, from, to))
      push(number, placeShift(places, index, from, to))
      row.toggleAttribute(FIRST, standing[0]?.row === row)
      row.toggleAttribute(LAST, standing.at(-1)?.row === row)
    })
  }

  const lift = (handle: HTMLElement, by: Grip['by']): Grip | undefined => {
    const rows = rowsIn(list)
    const from = rows.findIndex(({ row }) => row === handle.closest("[data-slot='row']"))
    const own = rows[from]
    if (!own) return undefined
    const { top } = list.getBoundingClientRect()
    const places = rows.map(({ row }) => {
      const box = row.getBoundingClientRect()
      return { top: box.top - top, height: box.height }
    })
    const taken: Grip = { rows, own, places, from, by, to: from }
    rows.forEach(({ row }) => row.toggleAttribute(LIFTED, row === own.row))
    list.setAttribute(SORTING, by)
    show(taken, from)
    grip = taken
    return taken
  }

  const go = (taken: Grip, to: number): void => {
    if (to === taken.to) return
    taken.to = to
    show(taken, to)
    say(taken, 'moved', to)
  }

  const release = (drops: boolean): void => {
    const taken = grip
    if (!taken) return
    const { rows, own, from, to } = taken
    const changes = drops && to !== from
    grip = undefined
    left = { tops: topsOf(rows, 'tile'), id: own.id }
    list.removeAttribute(SORTING)
    own.row.querySelector(HANDLE)?.setAttribute('aria-pressed', 'false')
    say(taken, drops ? 'dropped' : 'cancelled', drops ? to : from)
    if (!changes) {
      settle()
      return
    }
    host.drop(from, to)
    requestAnimationFrame(() => left && settle())
  }

  // ── Settling ────────────────────────────────────────────────────────────────

  const settle = (): void => {
    release(false)
    const rows = rowsIn(list)
    const now = rows.map(({ id }) => id)
    const before = left
    left = undefined
    if (!before && sameOrder(order, now)) {
      remember(rows)
      return
    }
    const tops = before?.tops ?? new Map(rows.flatMap(({ id, tile }) => (known.has(id) ? [[id, (known.get(id) ?? 0) + wayOf(tile)] as const] : [])))
    const jumpers = new Set(before ? [before.id] : jumped(order, now))
    list.setAttribute(STILL, '')
    for (const { id, row, tile, number } of rows) {
      row.toggleAttribute(LIFTED, jumpers.has(id))
      tile.getAnimations().forEach((animation) => animation.cancel())
      push(tile, 0)
      push(number, 0)
      row.removeAttribute(FIRST)
      row.removeAttribute(LAST)
    }
    remember(rows)
    const { choice, ease } = readMotion(list)
    list.removeAttribute(STILL)
    for (const { id, row, tile } of rows) {
      const top = known.get(id) ?? 0
      const way = (tops.get(id) ?? top) - top
      const land = (): void => row.removeAttribute(LIFTED)
      if (choice <= 0 || Math.abs(way) < SETTLED) land()
      else tile.animate([{ translate: `0 ${way}px` }, { translate: '0 0' }], { duration: choice, easing: ease }).onfinish = land
    }
  }

  // ── Pointer ─────────────────────────────────────────────────────────────────

  const drag = (event: PointerEvent): Drag | undefined => {
    const handle = handleOf(event.target)
    const tile = handle?.closest<HTMLElement>("[data-slot='tile']")
    if (!handle || !tile || !list.contains(handle) || handle.disabled) return undefined
    release(true)
    const lag = tile.getBoundingClientRect().top - (tile.parentElement?.getBoundingClientRect().top ?? 0)
    tile.getAnimations().forEach((animation) => animation.cancel())
    const taken = lift(handle, 'pointer')
    if (!taken) return undefined
    const { element, top, bottom } = viewOf(list)
    const scrolled = element.scrollTop
    const box = list.getBoundingClientRect()
    const reach = reachOf({ top, bottom }, box, scrolled, element.scrollHeight - element.clientHeight)
    const listening = new AbortController()
    let at = event.clientY
    let position = scrolled
    let frame = 0
    let last = 0

    const follow = (): void => {
      if (grip !== taken) return
      const offset = within(taken.places, taken.from, lag + at - event.clientY + element.scrollTop - scrolled)
      push(taken.own.tile, offset)
      go(taken, placeAt(taken.places, taken.from, offset))
    }
    const pull = (now: number): void => {
      const speed = grip === taken ? pullAt(at, top, bottom) : 0
      const passed = last === 0 ? 0 : (now - last) / MILLISECONDS_PER_SECOND
      const next = pulledTo(position, speed * PULL * passed, reach)
      const stands = speed === 0 || (passed > 0 && next === position)
      frame = 0
      last = stands ? 0 : now
      if (stands) return
      position = next
      element.scrollTop = position
      follow()
      frame = requestAnimationFrame(pull)
    }
    const give = (key: KeyboardEvent): void => {
      if (key.key !== 'Escape') return
      key.preventDefault()
      key.stopPropagation()
      release(false)
    }
    follow()
    window.addEventListener('keydown', give, { capture: true, signal: listening.signal })
    window.addEventListener('scroll', follow, { capture: true, passive: true, signal: listening.signal })

    return {
      move({ clientY }) {
        if (grip !== taken) return
        at = clientY
        follow()
        if (frame !== 0) return
        position = element.scrollTop
        frame = requestAnimationFrame(pull)
      },
      end(how) {
        cancelAnimationFrame(frame)
        listening.abort()
        if (grip === taken) release(how === 'released')
      },
    }
  }

  // ── Keys ────────────────────────────────────────────────────────────────────

  const reveal = ({ places, to }: Grip): void => {
    const { element, top, bottom } = viewOf(list)
    const place = places[to]
    if (!place) return
    const start = list.getBoundingClientRect().top + place.top
    const over = Math.min(0, start - top - place.height) || Math.max(0, start + place.height + place.height - bottom)
    if (over !== 0) element.scrollBy({ top: over, behavior: readMotion(list).choice > 0 ? 'smooth' : 'instant' })
  }

  const press = (event: KeyboardEvent): void => {
    const handle = handleOf(event.target)
    if (!handle || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const presses = event.key === ' ' || event.key === 'Enter'
    const taken = grip
    if (!taken) {
      if (!presses || handle.disabled) return
      event.preventDefault()
      const lifted = event.repeat ? undefined : lift(handle, 'keys')
      if (!lifted) return
      handle.setAttribute('aria-pressed', 'true')
      say(lifted, 'lifted', lifted.from)
      return
    }
    const end = taken.rows.length - 1
    const ways: Readonly<Record<string, number>> = { ArrowDown: taken.to + 1, ArrowUp: taken.to - 1, Home: 0, End: end }
    const wanted = Object.hasOwn(ways, event.key) ? ways[event.key] : undefined
    if (taken.by === 'pointer' || (wanted === undefined && !presses && event.key !== 'Escape')) return
    event.preventDefault()
    event.stopPropagation()
    if (wanted === undefined) {
      if (!event.repeat) release(presses)
      return
    }
    go(taken, Math.min(end, Math.max(0, wanted)))
    push(taken.own.tile, wayTo(taken.places, taken.from, taken.to))
    reveal(taken)
  }

  const leave = ({ target }: FocusEvent): void => {
    if (grip?.by === 'keys' && target !== list.ownerDocument.activeElement) release(true)
  }

  // ── Life ────────────────────────────────────────────────────────────────────

  const stop = followDrags(list, drag)
  list.addEventListener('keydown', press)
  list.addEventListener('focusout', leave)
  remember(rowsIn(list))

  return {
    settle,
    disconnect() {
      stop()
      release(false)
      list.removeEventListener('keydown', press)
      list.removeEventListener('focusout', leave)
    },
  }
}
