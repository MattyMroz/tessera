import type { CDPSession } from '@playwright/test'
import { settle, type Lab } from './lab'

export type Axis = { readonly name: 'mode' | 'size'; readonly values: readonly [string, string] }

export const MODE: Axis = { name: 'mode', values: ['dark', 'light'] }
export const SIZE: Axis = { name: 'size', values: ['lg', 'md'] }

const TURNS = 8
const MILLISECONDS = 1000
const HOLD = 'data-motion-hold'
const UNUSED = 'data-unused'

export async function atPace<Value>(cdp: CDPSession, slower: number, measure: () => Promise<Value>): Promise<Value> {
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: slower })
  try {
    return await measure()
  } finally {
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 })
  }
}

export async function measureChange(lab: Lab, { name, values }: Axis): Promise<number> {
  const idle: number[] = []
  const busy: number[] = []
  for (let turn = 0; turn < TURNS; turn += 1) {
    idle.push(await measureFrame(lab, { [UNUSED]: String(turn) }))
    busy.push(await measureFrame(lab, { [`data-${name}`]: values[turn % 2 === 0 ? 0 : 1], [HOLD]: '' }))
    await lab.page.evaluate((hold) => document.documentElement.removeAttribute(hold), HOLD)
  }
  return Math.max(0, Math.min(...busy) - Math.min(...idle))
}

async function measureFrame({ page, cdp }: Lab, attributes: Readonly<Record<string, string>>): Promise<number> {
  await settle(page)
  const before = await readBusyTime(cdp)
  await page.evaluate(async (written) => {
    for (const [name, value] of Object.entries(written)) document.documentElement.setAttribute(name, value)
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  }, attributes)
  return (await readBusyTime(cdp)) - before
}

async function readBusyTime(cdp: CDPSession): Promise<number> {
  const { metrics } = await cdp.send('Performance.getMetrics')
  const time = metrics.find(({ name }) => name === 'TaskDuration')
  if (!time) throw new Error('Chromium no longer reports TaskDuration')
  return time.value * MILLISECONDS
}
