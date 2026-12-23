import { drawFrames, measureSpare, type Flight } from './flight'
import { findPart } from './parts'
import type { Drawing } from './rider'

type Plate = { readonly pill: HTMLElement; readonly frame: HTMLElement; readonly fill: HTMLElement }

export function createPlate(pill: HTMLElement): Drawing {
  const plate: Plate = { pill, frame: findPart(pill, 'frame'), fill: findPart(pill, 'fill') }
  return {
    fly(flight, mirrored) {
      stretch(plate, flight, mirrored)
      if (flight.duration <= 0) return []
      const frames = drawFrames(flight, mirrored)
      const timing: KeyframeAnimationOptions = { duration: flight.duration, easing: 'linear' }
      return [plate.frame.animate(frames.frame, timing), plate.fill.animate(frames.fill, timing)]
    },
  }
}

function stretch({ pill, frame, fill }: Plate, flight: Flight, mirrored: boolean): void {
  const { x, y, width, height } = flight.to
  const reach = measureSpare(flight) + height
  const [far, near] = mirrored ? (['right', 'left'] as const) : (['left', 'right'] as const)
  const room = pill.parentElement?.scrollWidth ?? 0
  Object.assign(pill.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` })
  pill.style.setProperty('--_before', `${x}px`)
  pill.style.setProperty('--_after', `${room - x - width}px`)
  Object.assign(frame.style, { [far]: `${-reach}px`, [near]: '0px' })
  Object.assign(fill.style, { [far]: `${reach}px`, [near]: `${-reach}px` })
}
