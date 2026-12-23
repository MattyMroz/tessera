import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { judgeSides, listStops, readStop, type Stop } from './focus-rings'
import { readTargets, watchTargets } from './hit-targets'
import { readLimits } from './limits'
import { lengthOf } from './number-words'
import { MODES, openStill, showWholePage, type Axes } from './open'
import { takePicture } from './picture'
import { readValues } from './pillar-values'

type Outlines = Readonly<Record<Stop['ring'], string>>

const LIMITS = readLimits()
const [RING, AWAY] = ['--ts-focus-ring', '--ts-focus-away'] as const
const REMOVALS = [{ demo: 'tag/Preview', things: ['Remove Fantasy', 'Remove School', 'Remove Trains'] }] as const

for (const name of ELEMENT_NAMES) {
  for (const mode of MODES) {
    test(`${name} shows where the keyboard is in ${mode}`, async ({ page, browserName }) => {
      const problems: string[] = []
      for (const demo of pagesOf(name)) problems.push(...(await walkWithKeys(page, demo, { mode }, browserName === 'webkit')))
      expect(problems).toEqual([])
    })
  }

  test(`${name} shows no ring after a mouse`, async ({ page }) => {
    const problems: string[] = []
    for (const demo of pagesOf(name)) problems.push(...(await walkWithMouse(page, demo)))
    expect(problems).toEqual([])
  })
}

for (const { demo, things } of REMOVALS) {
  test(`${demo} hands the focus to the next thing, and at the end to the one before`, async ({ page }) => {
    await openStill(page, demo)
    const [first, second, third] = things.map((thing) => page.getByRole('button', { name: thing }))
    if (!first || !second || !third) throw new Error('There are not enough things to remove')
    await first.press('Enter')
    await expect(second).toBeFocused()
    await third.press('Enter')
    await expect(second).toBeFocused()
  })
}

async function openWhole(page: Page, demo: string, axes: Axes): Promise<Outlines> {
  await openStill(page, demo, axes)
  await showWholePage(page)
  await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur())
  const look = await readValues(page, axes, [RING, AWAY])
  const [ring, away] = [lengthOf(look, RING), lengthOf(look, AWAY)]
  return { around: `${ring}px at ${away}px`, inside: `${ring}px at ${-ring}px`, edge: '' }
}

async function walkWithKeys(page: Page, demo: string, axes: Axes, skipsLinks: boolean): Promise<string[]> {
  const outlines = await openWhole(page, demo, axes)
  const stops = (await listStops(page)).filter(({ isLink }) => !(isLink && skipsLinks))
  const before = await takePicture(page)
  const seen = new Set<number>()
  const problems: string[] = []
  for (let step = 0; step < 2 * stops.length + 2 && seen.size < stops.length; step += 1) {
    await page.keyboard.press('Tab')
    const stop = await readStop(page)
    if (!stop || seen.has(stop.index)) continue
    seen.add(stop.index)
    problems.push(...judgeStop(stop, outlines), ...(await judgeSides(page, before, stop, LIMITS.lineRatio)))
  }
  return [...problems, ...stops.filter(({ index }) => !seen.has(index)).map(({ name }) => `Tab never comes to ${name} in ${demo}`)]
}

async function walkWithMouse(page: Page, demo: string): Promise<string[]> {
  const outlines = { ...(await openWhole(page, demo, {})), around: '', inside: '' }
  await watchTargets(page)
  const problems: string[] = []
  for (const { center } of await readTargets(page)) {
    await page.mouse.click(center.x, center.y)
    const stop = await readStop(page)
    if (stop) problems.push(...judgeStop(stop, outlines))
  }
  return problems
}

function judgeStop({ name, ring, outline, shadow, wantedShadow }: Stop, outlines: Outlines): string[] {
  return [
    ...(outline === outlines[ring] ? [] : [`${name} has the outline "${outline}" instead of "${outlines[ring]}"`]),
    ...(ring !== 'edge' || shadow === wantedShadow ? [] : [`${name} has the edge "${shadow}" instead of "${wantedShadow}"`]),
  ]
}
