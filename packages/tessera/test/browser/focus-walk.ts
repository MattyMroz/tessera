import type { Page } from '@playwright/test'
import { judgeSides, listStops, readStop, type Stop } from './focus-rings'
import { readLimits } from './limits'
import { lengthOf } from './number-words'
import { openStill, showWholePage, type Axes } from './open'
import { takePicture } from './picture'
import { readValues } from './pillar-values'

type Outlines = Readonly<Record<Stop['ring'], string>>

type Walk = { readonly start: string; readonly step: string }

const LIMITS = readLimits()
const [RING, AWAY] = ['--ts-focus-ring', '--ts-focus-away'] as const

export const LIST = "[role='menu'], [role='listbox']"

export async function openWhole(page: Page, demo: string, axes: Axes): Promise<Outlines> {
  await openStill(page, demo, axes)
  await showWholePage(page)
  const look = await readValues(page, axes, [RING, AWAY])
  const [ring, away] = [lengthOf(look, RING), lengthOf(look, AWAY)]
  return { around: `${ring}px at ${away}px`, inside: `${ring}px at ${-ring}px`, edge: '' }
}

export async function walkWithKeys(page: Page, demo: string, axes: Axes, skipsLinks: boolean): Promise<string[]> {
  const outlines = await openWhole(page, demo, axes)
  const { start, step: next } = await findWay(page)
  const stops = (await listStops(page)).filter(({ isLink }) => !(isLink && skipsLinks))
  const before = await takePicture(page)
  const seen = new Set<number>()
  const problems: string[] = []
  for (let step = 0; step < 2 * stops.length + 2 && !stops.every(({ index }) => seen.has(index)); step += 1) {
    await page.keyboard.press(step === 0 ? start : next)
    const stop = await readStop(page)
    if (!stop || seen.has(stop.index)) continue
    seen.add(stop.index)
    problems.push(...judgeStop(stop, outlines), ...(await judgeSides(page, before, stop, LIMITS.lineRatio)))
  }
  return [...problems, ...stops.filter(({ index }) => !seen.has(index)).map(({ name }) => `${next} never comes to ${name} in ${demo}`)]
}

export async function findWay(page: Page): Promise<Walk> {
  if ((await page.locator(LIST).count()) > 0) return { start: 'Home', step: 'ArrowDown' }
  await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur())
  return { start: 'Tab', step: 'Tab' }
}

export function judgeStop({ name, ring, outline, shadow, wantedShadow }: Stop, outlines: Outlines): string[] {
  return [
    ...(outline === outlines[ring] ? [] : [`${name} has the outline "${outline}" instead of "${outlines[ring]}"`]),
    ...(ring !== 'edge' || shadow === wantedShadow ? [] : [`${name} has the edge "${shadow}" instead of "${wantedShadow}"`]),
  ]
}
