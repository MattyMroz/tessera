import { isRightToLeft } from '../../behavior/direction'
import { followDrags, type DragStart } from '../../behavior/drag'
import { readPillar } from '../../behavior/pillar'
import { areSamePlaces, chooseLanding, clampPlaces, findNearest, findThing, isSamePlace, numberStops } from './carousel-places'

type CarouselRules = {
  readonly first: number
  readonly onStops: (stops: readonly number[]) => void
  readonly onNear: (index: number) => void
  readonly onPlace: (index: number) => void
}

export type CarouselDrive = { readonly go: (index: number) => void; readonly visit: (index: number) => void; readonly stop: () => void }

type Lane = {
  readonly scroller: HTMLElement
  readonly readWay: () => 1 | -1
  readonly readPlace: () => number
  readonly isStale: () => boolean
  readonly listPlaces: () => readonly number[]
  readonly moveTo: (place: number, isSmooth: boolean) => void
  readonly hold: (isHeld: boolean) => void
}

type Course = {
  readonly lane: Lane
  readonly rules: CarouselRules
  places: readonly number[]
  stops: readonly number[]
  near: number
  told: number
  goal: number | undefined
  hand: 'away' | 'scrolls' | 'grips'
}

const SCROLLER = "[data-block='view'] > [data-part='content']"
const OWN_DRAG = "input, textarea, select, [contenteditable], [role='slider'], [role='scrollbar']"

export function driveCarousel(row: HTMLElement, rules: CarouselRules): CarouselDrive {
  const lane = openLane(row)
  const { scroller } = lane
  const course: Course = { lane, rules, places: [], stops: [], near: rules.first, told: rules.first, goal: undefined, hand: 'away' }
  const listening = new AbortController()
  const passive = { passive: true, signal: listening.signal }
  measure(course)
  const sizes = new ResizeObserver(() => measure(course))
  for (const thing of [scroller, ...row.children]) sizes.observe(thing)
  const letGo = followDrags(scroller, followHand(course), { slop: () => readPillar(scroller, '--ts-size-slack') })
  scroller.addEventListener('scroll', () => follow(course), passive)
  scroller.addEventListener('scrollend', () => settle(course), passive)
  for (const type of ['wheel', 'touchstart']) scroller.addEventListener(type, () => (course.goal = undefined), passive)
  return {
    go: (index) => go(course, index),
    visit: (index) => visit(course, index),
    stop() {
      letGo()
      listening.abort()
      sizes.disconnect()
    },
  }
}

function openLane(row: HTMLElement): Lane {
  const scroller = row.closest<HTMLElement>(SCROLLER)
  if (!scroller) throw new Error('A carousel needs a view to scroll')
  const readWay = (): 1 | -1 => (isRightToLeft(scroller) ? -1 : 1)
  const readPlace = (): number => scroller.scrollLeft * readWay()
  let [room, length] = [0, 0]
  return {
    scroller,
    readWay,
    readPlace,
    isStale: () => scroller.clientWidth !== room || scroller.scrollWidth !== length,
    listPlaces() {
      ;[room, length] = [scroller.clientWidth, scroller.scrollWidth]
      const frame = scroller.getBoundingClientRect()
      const [way, at] = [readWay(), readPlace()]
      const scale = scroller.offsetWidth === 0 ? 1 : frame.width / scroller.offsetWidth
      const middles = [...row.children].map((thing) => {
        const { left, width } = thing.getBoundingClientRect()
        return at + (way * (left + width / 2 - frame.left - frame.width / 2)) / scale
      })
      return clampPlaces(middles, length - room)
    },
    moveTo: (place, isSmooth) => scroller.scrollTo({ left: place * readWay(), behavior: isSmooth ? 'smooth' : 'instant' }),
    hold: (isHeld) => void scroller.parentElement?.toggleAttribute('data-held', isHeld),
  }
}

function measure(course: Course): void {
  const { lane, rules, goal, near, hand } = course
  const places = lane.listPlaces()
  if (areSamePlaces(places, course.places)) return
  course.places = places
  course.stops = numberStops(places)
  rules.onStops(course.stops)
  if (hand !== 'grips') lane.moveTo(places[goal ?? near] ?? 0, false)
}

function readNear(course: Course): number {
  if (course.lane.isStale()) measure(course)
  return findNearest(course.places, course.lane.readPlace())
}

function show(course: Course, index: number): void {
  const { rules, stops, near } = course
  if (stops[index] === stops[near]) return
  course.near = findThing(stops, stops[index] ?? 0)
  rules.onNear(course.near)
}

function tell(course: Course): void {
  const { rules, stops, near, told } = course
  if (stops[near] === stops[told]) return
  course.told = near
  rules.onPlace(near)
}

function go(course: Course, index: number): void {
  const { lane, places } = course
  const place = places[index] ?? 0
  course.goal = index
  show(course, index)
  tell(course)
  if (isSamePlace(place, lane.readPlace())) settle(course)
  else lane.moveTo(place, readPillar(lane.scroller, '--ts-motion-move') > 0)
}

function visit(course: Course, index: number): void {
  const { stops, goal, near, hand } = course
  course.told = index
  if (hand === 'away' && stops[index] !== stops[goal ?? near]) go(course, index)
}

function follow(course: Course): void {
  if (course.goal !== undefined) return
  if (course.hand === 'away') course.hand = 'scrolls'
  show(course, readNear(course))
}

function settle(course: Course): void {
  if (course.hand === 'grips') return
  course.hand = 'away'
  course.goal = undefined
  course.lane.hold(false)
  show(course, readNear(course))
  tell(course)
}

function followHand(course: Course): DragStart {
  const { lane } = course
  const { scroller } = lane
  let landing = 0
  return (press) => {
    const isTaken = press.target instanceof Element && press.target.closest(OWN_DRAG) !== null
    if (press.pointerType !== 'mouse' || isTaken || scroller.scrollWidth <= scroller.clientWidth) return undefined
    cancelAnimationFrame(landing)
    const [way, place, from] = [lane.readWay(), lane.readPlace(), course.goal ?? course.near]
    const [rest, coast] = [readPillar(scroller, '--ts-motion-out'), readPillar(scroller, '--ts-motion-move')]
    let last = { x: press.clientX, at: press.timeStamp, speed: 0 }
    course.hand = 'grips'
    course.goal = undefined
    lane.hold(true)
    return {
      move({ clientX, timeStamp }) {
        last = { x: clientX, at: timeStamp, speed: (way * (last.x - clientX)) / Math.max(1, timeStamp - last.at) }
        lane.moveTo(place + way * (press.clientX - clientX), false)
      },
      end(how) {
        const reach = performance.now() - last.at > rest ? 0 : last.speed * coast
        landing = requestAnimationFrame(() => {
          course.hand = 'away'
          if (scroller.isConnected) go(course, how === 'lost' ? from : chooseLanding(course.places, { from, at: lane.readPlace(), reach }))
        })
      },
    }
  }
}
