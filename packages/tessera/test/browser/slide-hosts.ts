import type { Locator, Page } from '@playwright/test'
import { finishAll, freezeAt, readBox, readPill, type Drawn } from './behavior/pill'

export type Host = {
  readonly at: number
  readonly kind: string
  readonly name: string
  readonly looks: readonly string[]
  readonly isList: boolean
  readonly things: number
  readonly chosen: number
  readonly isStacked: boolean
}

export type Times = Readonly<Record<'lead' | 'trail' | 'move' | 'out', number>>

export type Flight = {
  readonly look: string
  readonly start: Drawn
  readonly end: Drawn
  readonly moving: readonly number[]
  readonly fading: readonly number[]
}

type Run = { readonly isMove: boolean; readonly duration: number }

const JUST_BEFORE_THE_END = 0.1

export async function catchFlights(page: Page): Promise<void> {
  await page.evaluate(() => {
    const hold = (): void => {
      const flights = [...document.querySelectorAll("[data-block='pill'][data-flying]")].flatMap((pill) => pill.getAnimations({ subtree: true }))
      for (const run of flights) if (run.playState === 'running') run.pause()
    }
    new MutationObserver(hold).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-flying', 'data-flown', 'data-lit'] })
  })
}

export async function markHosts(page: Page): Promise<Host[]> {
  return page.evaluate(() => {
    const PILL = "[data-block='pill']"
    const THING = "[data-block='box'], [data-block='row'], [data-part='seat']"
    const OFF = ":disabled, [aria-disabled='true'], [data-disabled]"
    const CHOSEN = "[aria-pressed='true'], [aria-checked='true'], [aria-selected='true'], [aria-current]:not([aria-current='false']), [data-chosen]"
    const TICK = "[data-slot='icon'] [data-look='check']"
    const lists = [...document.querySelectorAll("[data-part='tiles'], [data-part='rows']")]
    const thumbs = [...document.querySelectorAll("[data-part='thumb']")]
    const hosts = [...new Set([...lists, ...thumbs, ...[...document.querySelectorAll(PILL)].flatMap((pill) => pill.parentElement ?? [])])]
    const isOnTop = (thing: Element): boolean => {
      const { x, y, width, height } = thing.getBoundingClientRect()
      const top = document.elementFromPoint(x + width / 2, y + height / 2)
      return top !== null && (thing.contains(top) || (thing.matches("[data-part='seat']") && top.closest('label, button, [role]')?.contains(thing) === true))
    }
    const listThings = (host: Element): Element[] => {
      const holderOf = (thing: Element): Element | undefined => hosts.filter((one) => one !== thing && one.contains(thing)).at(-1)
      return [...host.querySelectorAll(THING)].filter((thing) => holderOf(thing) === host && !thing.parentElement?.closest(THING) && !thing.matches(OFF) && thing.checkVisibility() && isOnTop(thing))
    }
    return hosts.flatMap((host, at) => {
      const things = listThings(host)
      if (things.length < 2) return []
      host.setAttribute('data-host', String(at))
      things.forEach((thing, place) => thing.setAttribute('data-thing', `${at}.${place}`))
      const looks = [...host.querySelectorAll(`:scope > ${PILL}`)].map((pill) => pill.getAttribute('data-look') ?? '')
      const chosen = things.flatMap((thing, place) => (thing.matches(CHOSEN) && !thing.querySelector(TICK) ? [place] : []))
      const [first, second] = things.map((thing) => thing.getBoundingClientRect())
      const isStacked = first !== undefined && second !== undefined && second.top >= first.bottom - 1
      const words = host.closest('[aria-label], [aria-labelledby], label')?.getAttribute('aria-label') ?? things.map((thing) => thing.textContent?.trim()).join(', ').slice(0, 40)
      const kind = `${host.getAttribute('data-part')} ${looks.join(' ')} ${isStacked} ${chosen.length > 0}`
      return [{ at, kind, name: `"${words}" in ${(host.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')}`, looks, isList: lists.includes(host), things: things.length, chosen: chosen.length === 1 ? (chosen[0] ?? -1) : -1, isStacked }]
    })
  })
}

export function thingOf(page: Page, { at }: Host, place: number): Locator {
  return page.locator(`[data-thing='${at}.${place}']`)
}


export async function pointAt(thing: Locator): Promise<void> {
  const { x, y, width, height } = await readBox(thing)
  const { mouse } = thing.page()
  await mouse.move(x + width / 2 - 1, y + height / 2)
  await mouse.move(x + width / 2, y + height / 2)
}

export async function readTimes(page: Page): Promise<Times> {
  return page.evaluate(() => {
    const style = getComputedStyle(document.documentElement)
    const read = (name: string): number => {
      const [, amount, unit] = /^([\d.]+)(ms|s)$/.exec(style.getPropertyValue(`--ts-motion-${name}`).trim()) ?? []
      return Number(amount) * (unit === 's' ? 1000 : 1)
    }
    return { lead: read('lead'), trail: read('trail'), move: read('move'), out: read('out') }
  })
}

export async function readFlights(page: Page, { at, looks }: Host): Promise<Flight[]> {
  const pills = looks.map((look) => page.locator(`[data-host='${at}'] > [data-block='pill'][data-look='${look}']`))
  const runs = await Promise.all(pills.map(listRuns))
  const longest = Math.max(0, ...runs.flat().map(({ duration }) => duration))
  if (longest === 0) return []
  await freezeAt(page, 0)
  const starts = await Promise.all(pills.map(readPill))
  await freezeAt(page, longest - JUST_BEFORE_THE_END)
  const ends = await Promise.all(pills.map(readPill))
  await finishAll(page)
  return looks.flatMap((look, place) => {
    const [own = [], start, end] = [runs[place], starts[place], ends[place]]
    const durationsOf = (isMove: boolean): number[] => own.flatMap((run) => (run.isMove === isMove ? [run.duration] : []))
    return own.length > 0 && start && end ? [{ look, start, end, moving: durationsOf(true), fading: durationsOf(false) }] : []
  })
}

async function listRuns(pill: Locator): Promise<Run[]> {
  return pill.evaluate((element) =>
    element.getAnimations({ subtree: true }).map((run) => ({
      isMove: run.effect instanceof KeyframeEffect && run.effect.target !== element,
      duration: Number(run.effect?.getComputedTiming().duration ?? 0),
    })),
  )
}
