export function swallowClick(page: Document): void {
  const listening = new AbortController()
  const everywhere = { capture: true, signal: listening.signal }
  const swallow = (event: MouseEvent): void => {
    if (event.detail === 0) return
    event.preventDefault()
    event.stopPropagation()
    listening.abort()
  }
  page.addEventListener('click', swallow, everywhere)
  page.addEventListener('pointerdown', () => listening.abort(), everywhere)
}
