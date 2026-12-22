import { sampleTimes, springTo, type Edge, type Spring } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Place = { readonly x: number; readonly y: number }

export type Course = { readonly x: Edge; readonly y: Edge }

type Pace = { readonly duration: number; readonly damping: number }

type Travel = { readonly x: Spring; readonly y: Spring; readonly duration: number; readonly animation: Animation }

// ── Constants ─────────────────────────────────────────────────────────────────

const TILE = "[data-slot='tile']"
const SPACE = ' '
const NO_TRACKS = 'none'
const NOT_LAID_OUT = 0
const ARRIVED: Course = { x: { at: 0, velocity: 0 }, y: { at: 0, velocity: 0 } }

// ── Courses ───────────────────────────────────────────────────────────────────

export function courseBetween(from: Place, to: Place, now: Course = ARRIVED): Course | undefined {
  const x = { at: from.x - to.x + now.x.at, velocity: now.x.velocity }
  const y = { at: from.y - to.y + now.y.at, velocity: now.y.velocity }
  return x.at === 0 && y.at === 0 ? undefined : { x, y }
}

export function travelFrames(x: Spring, y: Spring, duration: number): Keyframe[] {
  return sampleTimes(duration).map((offset) => ({ offset, translate: `${x(offset * duration).at}px ${y(offset * duration).at}px` }))
}

// ── Driver ────────────────────────────────────────────────────────────────────

function tilesOf(grid: HTMLElement): HTMLElement[] {
  return [...grid.children].filter((child): child is HTMLElement => child instanceof HTMLElement && child.matches(TILE))
}

function placesOf(grid: HTMLElement): Map<HTMLElement, Place> {
  return new Map(tilesOf(grid).map((tile) => [tile, { x: tile.offsetLeft, y: tile.offsetTop }]))
}

function columnsOf(grid: HTMLElement): number {
  const tracks = getComputedStyle(grid).gridTemplateColumns
  return grid.offsetWidth === 0 || tracks === NO_TRACKS ? NOT_LAID_OUT : tracks.split(SPACE).length
}

export function connectTravel(grid: HTMLElement): () => void {
  const travels = new Map<HTMLElement, Travel>()
  let places = placesOf(grid)
  let columns = columnsOf(grid)

  const courseNow = (tile: HTMLElement): Course => {
    const travel = travels.get(tile)
    const elapsed = travel?.animation.currentTime
    if (!travel || typeof elapsed !== 'number' || elapsed >= travel.duration) return ARRIVED
    return { x: travel.x(elapsed), y: travel.y(elapsed) }
  }

  const send = (tile: HTMLElement, course: Course, { duration, damping }: Pace): void => {
    const x = springTo(course.x, 0, duration, damping)
    const y = springTo(course.y, 0, duration, damping)
    travels.get(tile)?.animation.cancel()
    travels.set(tile, { x, y, duration, animation: tile.animate(travelFrames(x, y, duration), { duration, easing: 'linear' }) })
  }

  const update = (): void => {
    const next = placesOf(grid)
    const count = columnsOf(grid)
    if (count !== columns && count !== NOT_LAID_OUT && columns !== NOT_LAID_OUT) {
      const { climb, damping } = readMotion(grid).slide
      const courses = [...next].map(([tile, place]) => ({ tile, course: courseBetween(places.get(tile) ?? place, place, courseNow(tile)) }))
      for (const { tile, course } of courses) if (course && climb > 0) send(tile, course, { duration: climb, damping })
    }
    places = next
    columns = count
  }

  const resizes = new ResizeObserver(update)
  resizes.observe(grid)
  return () => {
    resizes.disconnect()
    travels.forEach(({ animation }) => animation.cancel())
  }
}
