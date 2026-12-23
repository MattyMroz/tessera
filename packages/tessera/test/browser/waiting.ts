export type Waiting = { readonly number: number; readonly says: string; readonly witness?: string }

export function takeOffWaiting(problems: readonly string[], waiting: readonly Waiting[], name: string): string[] {
  const unknown = problems.filter((problem) => !waiting.some(({ says }) => problem.includes(says)))
  const corrected = waiting.filter(({ says, witness }) => witness === name && !problems.some((problem) => problem.includes(says)))
  return [...unknown, ...corrected.map(({ number, says }) => `number ${number} is corrected, nothing says "${says}": take it off the list that waits`)]
}
