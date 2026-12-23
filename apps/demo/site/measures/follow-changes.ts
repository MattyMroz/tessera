const CHANGES: MutationObserverInit = { subtree: true, childList: true, characterData: true, attributes: true }

export function followChanges(example: Element, measure: () => void): () => void {
  const page = example.ownerDocument
  const listening = new AbortController()
  const { signal } = listening
  let frame = 0
  const schedule = (): void => {
    cancelAnimationFrame(frame)
    if (!signal.aborted) frame = requestAnimationFrame(measureStill)
  }
  const measureStill = (): void => {
    if (!example.isConnected || example.querySelector('[data-pressing]')) return
    const moves = example.getAnimations({ subtree: true }).filter(isMove)
    if (moves.length === 0) measure()
    else void Promise.allSettled(moves.map(({ finished }) => finished)).then(schedule)
  }
  const mutations = new MutationObserver(schedule)
  const sizes = new ResizeObserver(schedule)
  mutations.observe(example, CHANGES)
  mutations.observe(page.documentElement, { attributes: true })
  sizes.observe(example)
  example.addEventListener('input', schedule, { signal })
  page.addEventListener('scroll', schedule, { capture: true, passive: true, signal })
  page.defaultView?.addEventListener('resize', schedule, { signal })
  page.fonts.addEventListener('loadingdone', schedule, { signal })
  schedule()
  return () => {
    listening.abort()
    cancelAnimationFrame(frame)
    mutations.disconnect()
    sizes.disconnect()
  }
}

function isMove({ timeline, playState, effect }: Animation): boolean {
  return timeline === document.timeline && playState === 'running' && effect?.getComputedTiming().endTime !== Infinity
}
