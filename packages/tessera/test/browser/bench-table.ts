import type { JSHandle, Page } from '@playwright/test'
import type { Bench } from './bench/bench'
import type { Point } from './bench/places'
import { clickList, holdStill, settle } from './open'
import { onBench, openBench, type Setting } from './open-bench'

export type Table = { readonly page: Page; readonly bench: JSHandle<Bench> }

export type Thing = { readonly path: string; readonly name: string; readonly point: Point }

export const CALM = 700

export async function openTable(page: Page, demo: string, setting?: Setting): Promise<Table> {
  const [of = '', list] = demo.split('#')
  await page.clock.resume()
  await openBench(page, of, setting)
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + CALM)
  const table = { page, bench: await onBench(page) }
  if (list === undefined) return table
  await clickList(page, list)
  await passTime(table, CALM)
  return table
}

export async function openStillTable(page: Page, demo: string, setting?: Setting): Promise<Table> {
  const [of = '', list] = demo.split('#')
  await openBench(page, of, setting)
  await holdStill(page)
  if (list !== undefined) {
    await clickList(page, list)
    await settle(page)
  }
  return { page, bench: await onBench(page) }
}

export async function passTime({ page, bench }: Table, time: number): Promise<void> {
  try {
    await page.clock.runFor(time)
  } catch (error) {
    await bench.evaluate((one, words) => one.note(words), String(error))
  }
}

export async function comeTo(table: Table, [x, y]: Point): Promise<void> {
  await table.page.mouse.move(0, 0)
  await passTime(table, CALM)
  await table.page.mouse.move(x, y)
}

export async function findThings({ bench }: Table, name: string): Promise<Thing[]> {
  return bench.evaluate((one, element) => {
    const own = one.list().filter((seen) => seen.element === element && seen.isShown)
    const kinds = new Map(own.toReversed().map((seen) => [seen.kind, seen]))
    return [...kinds.values()].toReversed().flatMap((seen) => one.pointsOf(seen.path).map((point) => ({ path: seen.path, name: seen.name, point })))
  }, name)
}
