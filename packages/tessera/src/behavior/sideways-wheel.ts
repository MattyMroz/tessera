import { readPillar } from './pillar'

export function turnWheelSideways(scroller: HTMLElement): () => void {
  const listening = new AbortController()
  let aim: number | undefined

  const turn = (event: WheelEvent): void => {
    if (event.ctrlKey || event.shiftKey || event.deltaX !== 0) return
    const way = getComputedStyle(scroller).direction === 'rtl' ? -1 : 1
    const from = aim ?? scroller.scrollLeft * way
    const to = Math.min(scroller.scrollWidth - scroller.clientWidth, Math.max(0, from + event.deltaY))
    if (to === from) return
    event.preventDefault()
    aim = to
    scroller.scrollTo({ left: to * way, behavior: readPillar(scroller, '--ts-motion-move') > 0 ? 'smooth' : 'instant' })
  }

  scroller.addEventListener('wheel', turn, { passive: false, signal: listening.signal })
  scroller.addEventListener('scrollend', () => (aim = undefined), { signal: listening.signal })
  return () => listening.abort()
}
