export function startNow(run: Animation, onEnd: () => void): Animation {
  run.startTime = run.timeline?.currentTime ?? null
  run.onfinish = onEnd
  return run
}

export function dropRun(run: Animation | undefined): void {
  if (!run) return
  run.onfinish = null
  run.cancel()
}

export function readElapsed(run: Animation | undefined): number {
  return typeof run?.currentTime === 'number' ? run.currentTime : Number.POSITIVE_INFINITY
}
