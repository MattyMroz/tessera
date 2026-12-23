import { drawFrames, measureSpare, type Flight, type Sides } from './flight'
import { dropRun, readElapsed, startNow } from './runs'

export type Pieces = { readonly pill: HTMLElement; readonly frame: HTMLElement; readonly fill: HTMLElement }

export type Fade = { readonly out: number; readonly curve: string }

export type Seen = { readonly sides: Sides; readonly strength: number }

export type Rider = {
  readonly look: () => Seen | undefined
  readonly ride: (flight: Flight, mirrored: boolean) => void
  readonly appear: (fade: Fade) => void
  readonly vanish: (fade: Fade) => void
  readonly stop: () => void
}

type Veil = { readonly from: number; readonly to: number; readonly run: Animation }

const FLYING = 'data-flying'

export function createRider(pieces: Pieces, onLand: () => void): Rider {
  const { pill } = pieces
  let flight: Flight | undefined
  let moves: readonly Animation[] = []
  let veil: Veil | undefined

  const stop = (): void => {
    for (const run of [...moves, veil?.run]) dropRun(run)
    pill.removeAttribute(FLYING)
    flight = undefined
    moves = []
    veil = undefined
  }
  const land = (): void => {
    stop()
    onLand()
  }
  const landWhenStill = (): void => {
    if ([...moves, veil?.run].every((run) => run?.playState !== 'running')) land()
  }
  const fadeTo = (to: number, { out, curve }: Fade, onEnd: () => void): void => {
    const from = readStrength(veil)
    dropRun(veil?.run)
    veil = { from, to, run: startNow(pill.animate({ opacity: [from, to] }, { duration: out, easing: curve, fill: 'forwards' }), onEnd) }
  }

  return {
    look: () => flight && { sides: flight.at(readElapsed(moves[0])), strength: readStrength(veil) },
    ride(next, mirrored) {
      moves.forEach(dropRun)
      stretch(pieces, next, mirrored)
      pill.setAttribute(FLYING, '')
      flight = next
      moves = next.duration > 0 ? startMoves(pieces, next, mirrored).map((run) => startNow(run, landWhenStill)) : []
    },
    appear(fade) {
      if (veil?.to === 0) fadeTo(1, fade, landWhenStill)
    },
    vanish: (fade) => fadeTo(0, fade, land),
    stop,
  }
}

function stretch({ pill, frame, fill }: Pieces, flight: Flight, mirrored: boolean): void {
  const { x, y, width, height } = flight.to
  const reach = measureSpare(flight) + height
  const [far, near] = mirrored ? (['right', 'left'] as const) : (['left', 'right'] as const)
  Object.assign(pill.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` })
  Object.assign(frame.style, { [far]: `${-reach}px`, [near]: '0px' })
  Object.assign(fill.style, { [far]: `${reach}px`, [near]: `${-reach}px` })
}

function startMoves({ frame, fill }: Pieces, flight: Flight, mirrored: boolean): readonly Animation[] {
  const frames = drawFrames(flight, mirrored)
  const timing: KeyframeAnimationOptions = { duration: flight.duration, easing: 'linear' }
  return [frame.animate(frames.frame, timing), fill.animate(frames.fill, timing)]
}

function readStrength(veil: Veil | undefined): number {
  if (!veil) return 1
  return veil.from + (veil.to - veil.from) * (veil.run.effect?.getComputedTiming().progress ?? 1)
}
