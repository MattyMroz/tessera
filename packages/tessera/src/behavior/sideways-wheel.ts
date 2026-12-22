import { readMotion } from '../sliding/motion'

const RTL = ':dir(rtl)'

export function scrollBehavior(element: Element): ScrollBehavior {
  return readMotion(element).choice > 0 ? 'smooth' : 'instant'
}

export function turnWheelSideways(viewport: HTMLElement, signal: AbortSignal): void {
  let wanted: number | null = null
  const turn = (event: WheelEvent): void => {
    if (event.ctrlKey || event.shiftKey || event.deltaX !== 0) return
    const way = viewport.matches(RTL) ? -1 : 1
    const from = wanted ?? way * viewport.scrollLeft
    const next = Math.min(viewport.scrollWidth - viewport.clientWidth, Math.max(0, from + event.deltaY))
    if (next === from) return
    event.preventDefault()
    wanted = next
    viewport.scrollTo({ left: way * next, behavior: scrollBehavior(viewport) })
  }
  const rest = (): void => {
    wanted = null
  }
  viewport.addEventListener('wheel', turn, { passive: false, signal })
  viewport.addEventListener('scrollend', rest, { signal })
}
