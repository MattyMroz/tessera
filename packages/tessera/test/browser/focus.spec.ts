import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { judgeSides, listStops, readStop, type Stop } from './focus-rings'
import { readTargets, watchTargets } from './hit-targets'
import { readLimits } from './limits'
import { lengthOf } from './number-words'
import { MODES, openStill, settle, showWholePage, type Axes } from './open'
import { takePicture } from './picture'
import { readValues } from './pillar-values'

type Outlines = Readonly<Record<Stop['ring'], string>>

type Walk = { readonly start: string; readonly step: string }

const LIMITS = readLimits()
const [RING, AWAY] = ['--ts-focus-ring', '--ts-focus-away'] as const
const LIST = "[role='menu'], [role='listbox']"
const ROWS = "[role^='menuitem'], [role='option']"
const TRIGGERS = "[aria-haspopup='menu'], [aria-haspopup='listbox']"
const REMOVALS = [
  {
    demo: 'tag/Preview',
    steps: [
      { gone: 'Remove Fantasy', next: 'Remove School' },
      { gone: 'Remove Trains', next: 'Bring back' },
    ],
  },
] as const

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
    for (const demo of pagesOf(name)) problems.push(...(await walkWithMouse(page, demo)), ...(await walkOverRows(page, demo)))
    expect(problems).toEqual([])
  })
}

for (const { demo, steps } of REMOVALS) {
  test(`${demo} hands the focus to the next thing`, async ({ page }) => {
    await openStill(page, demo)
    for (const { gone, next } of steps) {
      await page.getByRole('button', { name: gone }).press('Enter')
      await expect(page.getByRole('button', { name: next })).toBeFocused()
    }
  })
}

async function openWhole(page: Page, demo: string, axes: Axes): Promise<Outlines> {
  await openStill(page, demo, axes)
  await showWholePage(page)
  const look = await readValues(page, axes, [RING, AWAY])
  const [ring, away] = [lengthOf(look, RING), lengthOf(look, AWAY)]
  return { around: `${ring}px at ${away}px`, inside: `${ring}px at ${-ring}px`, edge: '' }
}

async function walkWithKeys(page: Page, demo: string, axes: Axes, skipsLinks: boolean): Promise<string[]> {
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

async function findWay(page: Page): Promise<Walk> {
  if ((await page.locator(LIST).count()) > 0) return { start: 'Home', step: 'ArrowDown' }
  await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur())
  return { start: 'Tab', step: 'Tab' }
}

async function walkWithMouse(page: Page, demo: string): Promise<string[]> {
  const outlines = { ...(await openWhole(page, demo, {})), around: '', inside: '' }
  if ((await page.locator(LIST).count()) > 0) return []
  await findWay(page)
  await watchTargets(page)
  const problems: string[] = []
  for (const { center } of await readTargets(page)) {
    await page.mouse.click(center.x, center.y)
    const stop = await readStop(page)
    if (stop) problems.push(...judgeStop(stop, outlines))
  }
  return problems
}

async function walkOverRows(page: Page, demo: string): Promise<string[]> {
  const outlines = { ...(await openWhole(page, demo, {})), around: '', inside: '' }
  if ((await page.locator(LIST).count()) > 0) return []
  const problems: string[] = []
  const rows = page.locator(ROWS).filter({ visible: true })
  for (const trigger of await page.locator(TRIGGERS).all()) {
    if (await trigger.isDisabled()) continue
    await trigger.click()
    await settle(page)
    for (const row of [rows.first(), rows.last()]) {
      await row.hover({ force: true })
      const stop = await readStop(page)
      problems.push(...(stop ? judgeStop(stop, outlines) : [`nothing has the focus in a list of ${demo}`]))
    }
    await page.keyboard.press('Escape')
    await settle(page)
  }
  return problems
}

function judgeStop({ name, ring, outline, shadow, wantedShadow }: Stop, outlines: Outlines): string[] {
  return [
    ...(outline === outlines[ring] ? [] : [`${name} has the outline "${outline}" instead of "${outlines[ring]}"`]),
    ...(ring !== 'edge' || shadow === wantedShadow ? [] : [`${name} has the edge "${shadow}" instead of "${wantedShadow}"`]),
  ]
}
