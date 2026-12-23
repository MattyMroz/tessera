import { findTip, type Tip } from './find-tip'

const READ = ['data-tip', 'data-tip-side', 'data-tip-shortcut', 'aria-label', 'aria-expanded']

export function watchAnchor(tip: Tip, onChange: (tip: Tip | undefined) => void): () => void {
  const { anchor } = tip
  const read = (): void => {
    const now = anchor.isConnected ? findTip(anchor) : undefined
    onChange(now?.anchor === anchor ? { ...now, side: tip.side } : undefined)
  }
  const changes = new MutationObserver(read)
  const sizes = new ResizeObserver(() => anchor.isConnected || read())
  changes.observe(anchor, { attributes: true, attributeFilter: READ, subtree: true, childList: true, characterData: true })
  sizes.observe(anchor)
  return () => {
    changes.disconnect()
    sizes.disconnect()
  }
}
