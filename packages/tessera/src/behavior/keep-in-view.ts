export type Span = { readonly start: number; readonly end: number }

export function findScroll(thing: Span, seen: Span, edge: number): number {
  const toStart = thing.start - edge - seen.start
  const toEnd = thing.end + edge - seen.end
  if (toStart < 0) return toStart
  return toEnd > 0 ? Math.min(toEnd, toStart) : 0
}

export function keepInView(scroller: HTMLElement, thing: Element, edge: number): void {
  const outer = scroller.getBoundingClientRect()
  const inner = thing.getBoundingClientRect()
  const left = scroller.scrollWidth > scroller.clientWidth ? findScroll({ start: inner.left, end: inner.right }, { start: outer.left, end: outer.right }, edge) : 0
  const top = scroller.scrollHeight > scroller.clientHeight ? findScroll({ start: inner.top, end: inner.bottom }, { start: outer.top, end: outer.bottom }, edge) : 0
  if (left !== 0 || top !== 0) scroller.scrollBy({ left, top })
}
