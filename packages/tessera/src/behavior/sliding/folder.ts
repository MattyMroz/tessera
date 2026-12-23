import { bendAt, type Radii } from './bend'
import { trim, type Flight } from './flight'
import { findPart } from './parts'
import { measurePlace } from './place'
import type { Drawing } from './rider'
import { findSlices, flySlices, listShifts, type Shift, type Slices } from './slices'

export type Folder = { readonly drawing: Drawing; readonly stop: () => void }

type Side = 'left' | 'right'

type Edge = { readonly side: Side; readonly gap: HTMLElement; readonly foot: HTMLElement; readonly shade: HTMLElement; readonly corner: HTMLElement }

type Pieces = { readonly pill: HTMLElement; readonly host: HTMLElement; readonly slices: Slices; readonly bridge: HTMLElement; readonly edges: readonly Edge[] }

type Step = { readonly offset: number; readonly inward: number; readonly foot: number; readonly corner: number }

const FLYING = 'data-flying'
const CHOSEN = '--tessera-chosen'
const NOBODY = '--tessera-nobody'
const VAST = '--_vast'
const SMALLEST_CORNER = 1 / 16
const SPARE = 2
const QUICK = 4
const OVERLAP = 1

export function createFolder(pill: HTMLElement, host: HTMLElement): Folder {
  const edges = [findEdge(pill, host, 'left', 'Left'), findEdge(pill, host, 'right', 'Right')]
  const pieces: Pieces = { pill, host, slices: findSlices(pill), bridge: findPart(pill, 'bridge'), edges }
  const listening = new AbortController()

  const settle = (): void => {
    if (pill.hasAttribute(FLYING)) return
    const gaps = edges.map((edge) => measureGap(host, edge.side, pieces.slices.middle))
    const bends = edges.map((edge, index) => bendShares(readRadii(edge), gaps[index] ?? 0))
    edges.forEach((edge, index) => bendCorner(host, edge.side, gaps[index] ?? 0, bends[index]?.corner ?? 1))
  }
  const sizes = new ResizeObserver(settle)
  for (const element of [host, ...edges.map(({ gap }) => gap)]) sizes.observe(element)
  host.addEventListener('scroll', settle, { passive: true, signal: listening.signal })

  return {
    drawing: {
      fly: (flight) => flyFolder(pieces, flight),
      land() {
        host.removeAttribute(FLYING)
        settle()
      },
    },
    stop() {
      sizes.disconnect()
      listening.abort()
    },
  }
}

function findEdge(pill: HTMLElement, host: HTMLElement, side: Side, name: string): Edge {
  const gap = findPart(pill, `gap${name}`)
  return { side, gap, foot: findPart(gap, 'foot'), shade: findPart(host, `shade${name}`), corner: findPart(host, `corner${name}`) }
}

function measureGap(host: HTMLElement, side: Side, shape: HTMLElement): number {
  const strip = measurePlace(host, host.parentElement ?? host)
  const place = measurePlace(host, shape)
  return side === 'left' ? place.x - strip.x : strip.x + strip.width - place.x - place.width
}

function readRadii({ gap, shade }: Edge): Radii {
  return { foot: gap.offsetHeight, corner: shade.offsetWidth }
}

function bendShares(radii: Radii, gap: number): Radii {
  const { foot, corner } = bendAt(gap, radii)
  return { foot: radii.foot > 0 ? foot / radii.foot : 1, corner: radii.corner > 0 ? corner / radii.corner : Math.min(1, Math.max(0, gap)) }
}

function bendCorner(host: HTMLElement, side: Side, gap: number, share: number): void {
  host.style.setProperty(`--_gap-${side}`, `${trim(gap)}px`)
  host.style.setProperty(`--_near-${side}`, share < 1 ? CHOSEN : NOBODY)
  host.style.setProperty(`--_strength-${side}`, String((1 - share) ** 2))
}

function flyFolder({ host, slices, bridge, edges }: Pieces, flight: Flight): readonly Animation[] {
  if (flight.duration <= 0) return []
  const shifts = listShifts(flight)
  const timing: KeyframeAnimationOptions = { duration: flight.duration, easing: 'linear' }
  const gaps = edges.map((edge) => measureGap(host, edge.side, slices[edge.side]))
  const ways = edges.map((edge, index) => planSteps(edge, gaps[index] ?? 0, shifts))
  const width = bridge.offsetWidth
  host.style.setProperty(VAST, `${(Math.max(...edges.map(({ corner }) => corner.offsetWidth)) * SPARE) / SMALLEST_CORNER}px`)
  host.setAttribute(FLYING, '')
  edges.forEach((edge, index) => bendCorner(host, edge.side, gaps[index] ?? 0, Math.min(1, ...(ways[index] ?? []).map((step) => step.corner))))
  return [
    ...flySlices(host, slices, shifts, timing, OVERLAP),
    bridge.animate(stretchBridge(shifts, width), timing),
    ...edges.flatMap((edge, index) => bendEdge(edge, ways[index] ?? [], timing)),
  ]
}

function planSteps(edge: Edge, rest: number, shifts: readonly Shift[]): readonly Step[] {
  const radii = readRadii(edge)
  return shifts.map(({ offset, left, right }) => {
    const inward = edge.side === 'left' ? left : -right
    return { offset, inward, ...bendShares(radii, rest + inward) }
  })
}

function bendEdge({ foot, shade, corner }: Edge, steps: readonly Step[], timing: KeyframeAnimationOptions): readonly Animation[] {
  const draw = (frame: (step: Step) => Keyframe): Keyframe[] => steps.map((step) => ({ offset: step.offset, ...frame(step) }))
  const walk = draw((step) => ({ translate: `${trim(step.inward)}px 0px`, scale: step.foot }))
  if (steps.every((step) => step.corner === 1)) return [foot.animate(walk, timing)]
  const fall = draw((step) => ({ opacity: (1 - step.corner) ** 2 }))
  const appear = draw((step) => ({ opacity: Math.min(1, (1 - step.corner) * QUICK) }))
  const round = draw((step) => ({ scale: Math.max(SMALLEST_CORNER, step.corner) }))
  const line = draw((step) => ({ opacity: (1 - step.corner) ** QUICK }))
  return [
    foot.animate(walk, timing),
    shade.animate(fall, timing),
    corner.animate(appear, timing),
    corner.animate(round, { ...timing, pseudoElement: '::before' }),
    corner.animate(line, { ...timing, pseudoElement: '::after' }),
  ]
}

function stretchBridge(shifts: readonly Shift[], width: number): Keyframe[] {
  return shifts.map(({ offset, left, right }) => ({ offset, translate: `${trim(left)}px 0px`, scale: `${(width + right - left) / Math.max(1, width)} 1` }))
}
