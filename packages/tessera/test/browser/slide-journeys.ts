import type { Page } from '@playwright/test'
import { finishAll, measureGap, readBox, type Drawn } from './behavior/pill'
import { round } from './findings'
import { pointAt, readFlights, thingOf, type Flight, type Host, type Times } from './slide-hosts'

export type Table = { readonly page: Page; readonly host: Host; readonly times: Times }

type Journey = { readonly from: Drawn; readonly to: Drawn; readonly flight: Flight | undefined }

const HOVER = 'hover'
const UNSEEN = 0.5
const CLOSE = 0.01

export async function judgeHover({ page, host, times }: Table): Promise<string[]> {
  if (!host.looks.includes(HOVER)) return host.isList ? ['has no highlight that goes with the cursor from thing to thing'] : []
  const there = judgeJourney(await hover(page, host, 0, 1), times, 'under the cursor')
  const back = judgeJourney(await hover(page, host, 1, 0), times, 'under the cursor on the way back')
  const rest = await readBox(thingOf(page, host, 0))
  await page.mouse.move(0, 0)
  const flight = (await readFlights(page, host)).find(({ look }) => look === HOVER)
  const isFading = flight?.fading.some((time) => Math.abs(time - times.out) < CLOSE) === true
  return [...there, ...back, ...(isFading && measureGap(flight.start, rest) <= UNSEEN ? [] : ['the highlight does not fade in its place when the cursor leaves'])]
}

export async function judgeChoice({ page, host, times }: Table): Promise<string[]> {
  const look = host.looks.find((one) => one !== HOVER)
  if (host.chosen === -1) return []
  if (look === undefined) return ['has no highlight that goes from the chosen thing to the next one']
  const next = host.chosen === 0 ? 1 : 0
  const there = judgeJourney(await choose(page, host, look, host.chosen, next), times, 'to the chosen one')
  const back = judgeJourney(await choose(page, host, look, next, host.chosen), times, 'to the chosen one on the way back')
  return [...there, ...back]
}

export async function judgeKeys({ page, host, times }: Table): Promise<string[]> {
  const first = thingOf(page, host, Math.max(0, host.chosen))
  await page.mouse.move(0, 0)
  await page.keyboard.press('Shift')
  await first.evaluate((thing) => thing instanceof HTMLElement && thing.focus())
  await finishAll(page)
  if (!(await first.evaluate((thing) => thing === document.activeElement))) return []
  const from = await readBox(first)
  const start = await first.getAttribute('data-thing')
  await page.keyboard.press(host.isStacked ? 'ArrowDown' : 'ArrowRight')
  const next = await page.evaluate(() => document.activeElement?.getAttribute('data-thing'))
  if (!next?.startsWith(`${host.at}.`) || next === start) return []
  const to = await readBox(page.locator(`[data-thing='${next}']`))
  const flights = (await readFlights(page, host)).filter(({ moving }) => moving.length > 0)
  return flights.length === 0 ? ['the highlight jumps with the keys'] : flights.flatMap((flight) => judgeJourney({ from, to, flight }, times, 'with the keys'))
}

export async function findFlightsWithoutMotion(page: Page, host: Host): Promise<string[]> {
  const journeys = host.looks.includes(HOVER) ? [await hover(page, host, 0, 1)] : []
  const look = host.looks.find((one) => one !== HOVER)
  if (look !== undefined && host.chosen !== -1) journeys.push(await choose(page, host, look, host.chosen, host.chosen === 0 ? 1 : 0))
  return journeys.flatMap(({ flight }) => (flight && flight.moving.length > 0 ? [`the highlight still flies for ${round(flight.moving[0] ?? 0)} ms`] : []))
}

async function hover(page: Page, host: Host, from: number, to: number): Promise<Journey> {
  await pointAt(thingOf(page, host, from))
  await finishAll(page)
  const places = [await readBox(thingOf(page, host, from)), await readBox(thingOf(page, host, to))] as const
  await pointAt(thingOf(page, host, to))
  return { from: places[0], to: places[1], flight: (await readFlights(page, host)).find(({ look }) => look === HOVER) }
}

async function choose(page: Page, host: Host, wanted: string, from: number, to: number): Promise<Journey> {
  await pointAt(thingOf(page, host, to))
  await finishAll(page)
  const places = [await readBox(thingOf(page, host, from)), await readBox(thingOf(page, host, to))] as const
  await page.mouse.down()
  await page.mouse.up()
  return { from: places[0], to: places[1], flight: (await readFlights(page, host)).find(({ look }) => look === wanted) }
}

function judgeJourney({ from, to, flight }: Journey, { lead, trail, move }: Times, where: string): string[] {
  if (!flight || flight.moving.length === 0) return [`the highlight jumps ${where}`]
  const [left, right] = [to.x - from.x, to.x + to.width - from.x - from.width]
  const isAcross = Math.max(Math.abs(left), Math.abs(right)) >= UNSEEN
  const isDown = Math.abs(to.y - from.y) >= UNSEEN
  const wanted = Math.max(isAcross ? (Math.abs(left + right) < CLOSE ? lead : trail) : 0, isDown ? move : 0)
  const wrong = flight.moving.find((time) => Math.abs(time - wanted) > CLOSE)
  return [
    ...(wrong === undefined ? [] : [`the highlight flies ${where} for ${round(wrong)} ms instead of ${round(wanted)}`]),
    ...(measureGap(flight.start, { ...from, height: to.height }) > UNSEEN ? [`the highlight does not start ${where} on the thing it leaves`] : []),
    ...(measureGap(flight.end, to) > UNSEEN ? [`the highlight does not end ${where} on the thing it goes to`] : []),
  ]
}
