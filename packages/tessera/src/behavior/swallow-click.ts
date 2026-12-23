export function swallowClick(page: Document, isReleased: boolean): void {
  const listening = new AbortController()
  const everywhere = { capture: true, signal: listening.signal }
  const forget = (): void => listening.abort()
  const forgetSoon = (): void => void setTimeout(forget)
  const swallow = (event: MouseEvent): void => {
    if (event.detail === 0) return
    event.preventDefault()
    event.stopPropagation()
  }
  page.addEventListener('click', swallow, everywhere)
  page.addEventListener('pointerdown', forget, everywhere)
  if (isReleased) forgetSoon()
  else page.addEventListener('pointerup', forgetSoon, everywhere)
}
