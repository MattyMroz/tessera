import { cpus } from 'node:os'
import { setTimeout as wait } from 'node:timers/promises'

export type Reading = { readonly busy: number; readonly all: number }

export const CALM = 50

const SAMPLE = 500
const SAMPLES = 30

export function readProcessor(): Reading {
  const times = cpus().map((core) => core.times)
  const all = times.flatMap((one) => Object.values(one)).reduce((sum, time) => sum + time, 0)
  return { busy: all - times.reduce((sum, { idle }) => sum + idle, 0), all }
}

export function measureBusy(before: Reading, after: Reading): number {
  return Math.round((100 * (after.busy - before.busy)) / Math.max(after.all - before.all, 1))
}

export async function waitForCalm(): Promise<void> {
  for (let sample = 0; sample < SAMPLES; sample += 1) {
    const before = readProcessor()
    await wait(SAMPLE)
    if (measureBusy(before, readProcessor()) < CALM) return
  }
}
