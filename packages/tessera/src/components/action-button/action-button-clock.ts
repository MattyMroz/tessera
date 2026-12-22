// ── Constants ─────────────────────────────────────────────────────────────────

const SECOND = 1000
const MINUTE = 60
const DIGITS = 2

// ── Clock ─────────────────────────────────────────────────────────────────────

export function clockText(seconds: number): string {
  return `${Math.floor(seconds / MINUTE)}:${String(seconds % MINUTE).padStart(DIGITS, '0')}`
}

export function watchClock(onTick: (seconds: number) => void): () => void {
  const from = performance.now()
  const passed = (): number => performance.now() - from
  let timer: ReturnType<typeof setTimeout> | undefined
  const wait = (): void => {
    timer = setTimeout(tick, SECOND - (passed() % SECOND))
  }
  const tick = (): void => {
    onTick(Math.round(passed() / SECOND))
    wait()
  }
  tick()
  return () => clearTimeout(timer)
}
