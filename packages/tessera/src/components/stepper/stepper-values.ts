export const STEP_STATES = ['done', 'current', 'error', 'upcoming'] as const

export type StepState = (typeof STEP_STATES)[number]

export function stateOf(index: number, current: number, failed: boolean): StepState {
  if (failed) return 'error'
  if (index === current) return 'current'
  return index < current ? 'done' : 'upcoming'
}

export function shownStep(current: number, count: number): number {
  return Math.min(Math.max(current, 0), Math.max(count - 1, 0))
}
