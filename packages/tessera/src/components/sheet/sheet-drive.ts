export type SwipeWay = 'down' | 'left' | 'right'

export function followSwipe(panel: HTMLElement, onWay: (way: SwipeWay) => void): () => void {
  const watch = new ResizeObserver(() => onWay(readWay(panel)))
  watch.observe(panel)
  return () => watch.disconnect()
}

function readWay({ offsetLeft, offsetTop, offsetWidth, offsetParent }: HTMLElement): SwipeWay {
  if (offsetTop > 0 || offsetWidth === offsetParent?.clientWidth) return 'down'
  return offsetLeft === 0 ? 'left' : 'right'
}
