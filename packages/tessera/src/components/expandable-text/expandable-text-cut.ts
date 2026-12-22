const WHOLE = 1

export function watchCut(text: HTMLElement | null, onCut: (cut: boolean) => void): (() => void) | undefined {
  if (!text) return undefined
  const sizes = new ResizeObserver(() => {
    if (text.dataset.open === undefined) onCut(text.scrollHeight - text.clientHeight > WHOLE)
  })
  sizes.observe(text)
  return () => sizes.disconnect()
}
