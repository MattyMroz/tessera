import type { JSHandle, Page } from '@playwright/test'
import type { Bench } from './bench/bench'
import type { Point } from './bench/places'
import { onBench, openBench } from './open-bench'

export type Table = { readonly page: Page; readonly bench: JSHandle<Bench> }

export type Thing = { readonly path: string; readonly point: Point }

export type Way = { readonly how: string; readonly act: (table: Table, thing: Thing) => Promise<void> }

const UNDER_THE_CURSOR = [100, 250, 380, 700]
const AFTER_OPENING = [0, 100, 250, 700]
const CALM = 700
const HELD = 20
const A_SHORT_PRESS = 70

export const HOVERS: readonly Way[] = UNDER_THE_CURSOR.map((time) => ({
  how: `${time} ms after the cursor came`,
  async act(table, thing) {
    await comeTo(table, thing.point)
    await passTime(table, time)
    await takeAway(table, thing.path)
  },
}))

export const PRESSES: readonly Way[] = [
  {
    how: 'under a pressed mouse',
    async act(table, thing) {
      await comeTo(table, thing.point)
      await table.page.mouse.down()
      await passTime(table, HELD)
      await takeAway(table, thing.path)
      await table.page.mouse.up()
      await passTime(table, CALM)
    },
  },
  {
    how: 'under a held key',
    async act(table, thing) {
      if (!(await holdSpace(table, thing))) return
      await takeAway(table, thing.path)
      await table.page.keyboard.up('Space')
      await passTime(table, CALM)
    },
  },
  {
    how: 'by itself after a key chose it',
    async act(table, thing) {
      if (!(await holdSpace(table, thing))) return
      await table.page.keyboard.up('Space')
      await passTime(table, CALM)
    },
  },
]

export const OPENINGS: readonly Way[] = AFTER_OPENING.map((time) => ({
  how: `${time} ms after a click opened it`,
  async act(table, thing) {
    await comeTo(table, thing.point)
    await table.page.mouse.down()
    await table.page.mouse.up()
    await passTime(table, time)
    await takeAway(table, thing.path)
  },
}))

export async function passTime({ page, bench }: Table, time: number): Promise<void> {
  try {
    await page.clock.runFor(time)
  } catch (error) {
    await bench.evaluate((one, words) => one.note(words), String(error))
  }
}

export async function openTable(page: Page, demo: string): Promise<Table> {
  const [of = '', list] = demo.split('#')
  await page.clock.resume()
  await openBench(page, of)
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + CALM)
  const table = { page, bench: await onBench(page) }
  if (list === undefined) return table
  await page.getByRole('button', { name: list }).or(page.getByRole('combobox', { name: list })).click()
  await passTime(table, CALM)
  return table
}

export async function takeAway(table: Table, path: string): Promise<void> {
  await table.bench.evaluate((one, gone) => one.remove(gone), path)
  await passTime(table, CALM)
}

export async function putBack(table: Table): Promise<void> {
  await table.bench.evaluate((one) => one.restore())
  await passTime(table, HELD)
}

async function holdSpace(table: Table, { path }: Thing): Promise<boolean> {
  const isFocused = await table.bench.evaluate((one, wanted) => one.focus(wanted), path)
  if (!isFocused) return false
  await table.page.keyboard.down('Space')
  await passTime(table, A_SHORT_PRESS)
  return true
}

async function comeTo(table: Table, [x, y]: Point): Promise<void> {
  await table.page.mouse.move(0, 0)
  await passTime(table, CALM)
  await table.page.mouse.move(x, y)
}
