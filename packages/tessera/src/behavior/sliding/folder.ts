import { bendAt, type Radii } from './bend'
import { trim, type Flight } from './flight'
import { findPart } from './parts'
import { measurePlace } from './place'
import type { Drawing } from './rider'
import { findSlices, flySlices, listShifts, type Shift, type Slices } from './slices'

export type Folder = { readonly drawing: Drawing; readonly stop: () => void }

type Side = 'left' | 'right'

type Edge = { readonly side: Side; readonly gap: HTMLElement; readonly foot: HTMLElement; readonly corner: HTMLElement; readonly plug: HTMLElement }

type Pieces = { readonly pill: HTMLElement; readonly host: HTMLElement; readonly slices: Slices; readonly bridge: HTMLElement; readonly edges: readonly Edge[] }

type Step = { readonly offset: number; readonly inward: number; readonly foot: number; readonly corner: number }

const FLYING = 'data-flying'
const CHOSEN = '--tessera-chosen'
const NOBODY = '--tessera-nobody'
const SMALLEST_CORNER = 1 / 16
const QUICK = 4

export function createFolder(pill: HTMLElement, host: HTMLElement): Folder {
  const edges = [findEdge(pill, 'left', 'Left'), findEdge(pill, 'right', 'Right')]
  const pieces: Pieces = { pill, host, slices: findSlices(pill), bridge: findPart(pill, 'bridge'), edges }
  const listening = new AbortController()

  const settle = (): void => {
    if (pill.hasAttribute(FLYING)) return
    const gaps = edges.map((edge) => measureGap(host, edge.side, pieces.slices.middle))
    const bends = edges.map((edge, index) => bendShares(edge, gaps[index] ?? 0))
    edges.forEach((edge, index) => bendCorner(pill, edge.side, gaps[index] ?? 0, bends[index]?.corner ?? 1))
  }
  const sizes = new ResizeObserver(settle)
  for (const element of [host, ...edges.map(({ gap }) => gap)]) sizes.observe(element)
  host.addEventListener('scroll', settle, { passive: true, signal: listening.signal })

  return {
    drawing: { fly: (flight) => flyFolder(pieces, flight), land: settle },
    stop() {
      sizes.disconnect()
      listening.abort()
    },
  }
}

function findEdge(pill: HTMLElement, side: Side, name: string): Edge {
  const gap = findPart(pill, `gap${name}`)
  return { side, gap, foot: findPart(gap, 'foot'), corner: findPart(pill, `corner${name}`), plug: findPart(pill, `plug${name}`) }
}

function measureGap(host: HTMLElement, side: Side, shape: HTMLElement): number {
  const strip = measurePlace(host, host.parentElement ?? host)
  const place = measurePlace(host, shape)
  return side === 'left' ? place.x - strip.x : strip.x + strip.width - place.x - place.width
}

function bendShares({ gap: ruler, corner }: Edge, gap: number): Radii {
  const whole = { foot: ruler.offsetHeight, corner: corner.offsetWidth }
  const bent = bendAt(gap, whole)
  return {
    foot: whole.foot > 0 ? bent.foot / whole.foot : 1,
    corner: whole.corner > 0 ? bent.corner / whole.corner : Math.min(1, Math.max(0, gap)),
  }
}

function bendCorner(pill: HTMLElement, side: Side, gap: number, share: number): void {
  pill.style.setProperty(`--_gap-${side}`, `${trim(gap)}px`)
  pill.style.setProperty(`--_near-${side}`, share < 1 ? CHOSEN : NOBODY)
  pill.style.setProperty(`--_strength-${side}`, String((1 - share) ** 2))
}

function flyFolder({ pill, host, slices, bridge, edges }: Pieces, flight: Flight): readonly Animation[] {
  if (flight.duration <= 0) return []
  const shifts = listShifts(flight)
  const timing: KeyframeAnimationOptions = { duration: flight.duration, easing: 'linear' }
  const gaps = edges.map((edge) => measureGap(host, edge.side, slices[edge.side]))
  const ways = edges.map((edge, index) => planSteps(edge, gaps[index] ?? 0, shifts))
  const nearest = ways.map((steps) => Math.min(...steps.map((step) => step.corner)))
  const width = bridge.offsetWidth
  edges.forEach((edge, index) => bendCorner(pill, edge.side, gaps[index] ?? 0, nearest[index] ?? 1))
  return [
    ...flySlices(host, slices, shifts, timing),
    bridge.animate(stretchBridge(shifts, width), timing),
    ...edges.flatMap((edge, index) => bendEdge(edge, ways[index] ?? [], timing)),
  ]
}

function planSteps(edge: Edge, rest: number, shifts: readonly Shift[]): readonly Step[] {
  return shifts.map(({ offset, left, right }) => {
    const inward = edge.side === 'left' ? left : -right
    return { offset, inward, ...bendShares(edge, rest + inward) }
  })
}

function bendEdge({ foot, corner, plug }: Edge, steps: readonly Step[], timing: KeyframeAnimationOptions): readonly Animation[] {
  const draw = (frame: (step: Step) => Keyframe): Keyframe[] => steps.map((step) => ({ offset: step.offset, ...frame(step) }))
  const walk = draw((step) => ({ translate: `${trim(step.inward)}px 0px`, scale: step.foot }))
  if (steps.every((step) => step.corner === 1)) return [foot.animate(walk, timing)]
  const shade = draw((step) => ({ opacity: (1 - step.corner) ** 2 }))
  const appear = draw((step) => ({ opacity: Math.min(1, (1 - step.corner) * QUICK) }))
  const round = draw((step) => ({ scale: Math.max(SMALLEST_CORNER, step.corner) }))
  const line = draw((step) => ({ opacity: (1 - step.corner) ** QUICK }))
  return [
    foot.animate(walk, timing),
    corner.animate(shade, timing),
    plug.animate(appear, timing),
    plug.animate(round, { ...timing, pseudoElement: '::before' }),
    plug.animate(line, { ...timing, pseudoElement: '::after' }),
  ]
}

function stretchBridge(shifts: readonly Shift[], width: number): Keyframe[] {
  return shifts.map(({ offset, left, right }) => ({ offset, translate: `${trim(left)}px 0px`, scale: `${(width + right - left) / Math.max(1, width)} 1` }))
}
