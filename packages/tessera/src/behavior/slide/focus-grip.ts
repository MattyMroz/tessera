const GRIP = "[role='slider']"

export function focusGrip(bar: HTMLElement, grip: number): void {
  const grips = bar.matches(GRIP) ? [bar] : [...bar.querySelectorAll<HTMLElement>(GRIP)]
  grips[grip]?.focus({ preventScroll: true })
}

export function passFocusToGrip(bar: HTMLElement, readPressed: () => number): () => void {
  const listening = new AbortController()
  const pass = (): void => {
    if (!bar.matches(GRIP)) focusGrip(bar, readPressed())
  }
  bar.addEventListener('focus', pass, { signal: listening.signal })
  return () => listening.abort()
}
