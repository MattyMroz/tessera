// ── Constants ─────────────────────────────────────────────────────────────────

export const DONE_SHOWN = 1600
export const FAILED_SHOWN = 3200

// ── Types ─────────────────────────────────────────────────────────────────────

export const ACTION_STATES = ['idle', 'working', 'done', 'failed'] as const

export type ActionState = (typeof ACTION_STATES)[number]

export type FacePlace = 'past' | 'now' | 'next'

export type Action = (signal: AbortSignal) => unknown

export type ActionRun = {
  start(action: Action, fail: (error: unknown) => void): void
  stop(): void
  leave(): void
}

// ── Faces ─────────────────────────────────────────────────────────────────────

export function placeOf(face: ActionState, shown: ActionState): FacePlace {
  if (face === shown) return 'now'
  return ACTION_STATES.indexOf(face) < ACTION_STATES.indexOf(shown) ? 'past' : 'next'
}

// ── Runs ──────────────────────────────────────────────────────────────────────

function isPromise(result: unknown): result is PromiseLike<unknown> {
  return typeof result === 'object' && result !== null && 'then' in result && typeof result.then === 'function'
}

export function createActionRun(show: (state: ActionState) => void): ActionRun {
  let current: AbortController | null = null
  let resting: ReturnType<typeof setTimeout> | undefined

  const rest = (): void => show('idle')

  const finish = (run: AbortController, state: 'done' | 'failed'): void => {
    if (run !== current) return
    current = null
    show(state)
    resting = state === 'done' ? setTimeout(rest, DONE_SHOWN) : setTimeout(rest, FAILED_SHOWN)
  }

  return {
    start(action, fail) {
      if (current) return
      clearTimeout(resting)
      const run = new AbortController()
      current = run
      const broken = (error: unknown): void => {
        if (run.signal.aborted) return
        finish(run, 'failed')
        fail(error)
      }
      try {
        const result = action(run.signal)
        if (!isPromise(result)) {
          finish(run, 'done')
          return
        }
        show('working')
        result.then(() => finish(run, 'done'), broken)
      } catch (error) {
        broken(error)
      }
    },
    stop() {
      const run = current
      if (!run) return
      current = null
      run.abort()
      show('idle')
    },
    leave() {
      current = null
      clearTimeout(resting)
    },
  }
}
