const CUT_START = 'data-cut-start'
const CUT_END = 'data-cut-end'
const CLEAR = 0.98

export function markCutEnds(viewport: Element, items: string): () => void {
  let first: Element | undefined
  let last: Element | undefined

  const sight = new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio } of entries) {
        const cut = intersectionRatio < CLEAR
        if (target === first) viewport.toggleAttribute(CUT_START, cut)
        if (target === last) viewport.toggleAttribute(CUT_END, cut)
      }
    },
    { root: viewport, threshold: CLEAR },
  )

  const watch = (): void => {
    const all = [...viewport.querySelectorAll(items)]
    if (first === all[0] && last === all.at(-1)) return
    first = all[0]
    last = all.at(-1)
    sight.disconnect()
    viewport.removeAttribute(CUT_START)
    viewport.removeAttribute(CUT_END)
    if (first) sight.observe(first)
    if (last) sight.observe(last)
  }

  const changes = new MutationObserver(watch)
  changes.observe(viewport, { childList: true, subtree: true })
  watch()

  return () => {
    changes.disconnect()
    sight.disconnect()
  }
}
