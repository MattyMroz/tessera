import { readMotion } from '../../sliding/motion'
import { createPopupFlight, menuGrace, type FlightPositioner } from '../../sliding/popup-flight'

const WATCHED = ['style', 'data-closed'] as const

function placeOf(positioner: HTMLElement): FlightPositioner {
  return {
    style: {
      get transform() {
        return `${positioner.style.left} ${positioner.style.top}`.trim()
      },
    },
    hasAttribute: (name) => positioner.hasAttribute(name),
  }
}

export function flyPanel(positioner: HTMLElement, panel: HTMLElement, item: () => string | undefined): () => void {
  const flight = createPopupFlight<HTMLElement>({ grace: menuGrace, motion: readMotion })
  const place = placeOf(positioner)
  const update = (): void => flight.update(place, panel, item())
  const observer = new MutationObserver(update)
  observer.observe(positioner, { attributes: true, attributeFilter: [...WATCHED] })
  update()
  return () => {
    observer.disconnect()
    flight.release(place, panel)
  }
}
