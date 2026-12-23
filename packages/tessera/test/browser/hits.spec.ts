import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { findGaps, readFocused, readHits, readTargets, watchTargets, type Target } from './hit-targets'
import { lengthOf } from './number-words'
import { FINGER, openStill, showWholePage, SIZES, withPage, type Axes } from './open'
import { readValues } from './pillar-values'

const LEAST = '--ts-size-target'
const LEFT_TO_BROWSER = 'auto'
const DRAGGED = "[data-block='text'][data-drag]"
const PLATFORMS = [
  { platform: 'app', cursor: 'default' },
  { platform: 'site', cursor: 'pointer' },
] as const

for (const name of ELEMENT_NAMES) {
  test(`${name} is big enough to hit`, ({ page }) => checkSizes(page, name))

  test(`${name} is big enough to hit with a finger`, ({ browser }) => withPage(browser, FINGER, (page) => checkSizes(page, name)))

  test(`${name} answers one pixel from every edge`, async ({ page }) => {
    const findings: Finding[] = []
    const seen = new Set<string>()
    for (const demo of pagesOf(name)) {
      for (const target of await openTargets(page, demo, {})) {
        if (!seen.has(target.kind)) findings.push(...(await hitEdges(page, target)))
        seen.add(target.kind)
      }
    }
    expect(gather(findings)).toEqual([])
  })

  test(`${name} leaves no gap that answers nobody between the things of one list`, async ({ page }) => {
    const gaps: string[] = []
    for (const demo of pagesOf(name)) {
      await openTargets(page, demo, {})
      gaps.push(...(await findGaps(page)).map((gap) => `${gap} in ${demo}`))
    }
    expect(gaps).toEqual([])
  })

  test(`${name} shows the cursor of what it does`, async ({ page }) => {
    const findings: Finding[] = []
    for (const { platform, cursor } of PLATFORMS) {
      for (const demo of pagesOf(name)) {
        for (const { name: target, isLink, isSlider, isTyped, cursor: given } of await openTargets(page, demo, { platform })) {
          const wanted = isTyped ? 'text' : isLink ? 'pointer' : isSlider ? 'default' : cursor
          if (given !== wanted && !(isTyped && given === LEFT_TO_BROWSER)) findings.push({ what: `the cursor over ${target} is "${given}" instead of "${wanted}"`, where: `in the ${platform}` })
        }
        const dragged = await page.locator(DRAGGED).evaluateAll((things) => things.filter((thing) => getComputedStyle(thing).cursor !== 'ew-resize').map((thing) => thing.textContent))
        findings.push(...dragged.map((words) => ({ what: `the cursor over the number "${words}" is not the double arrow`, where: `in the ${platform}` })))
      }
    }
    expect(gather(findings)).toEqual([])
  })
}

async function checkSizes(page: Page, name: string): Promise<void> {
  const findings: Finding[] = []
  for (const demo of pagesOf(name)) {
    await openTargets(page, demo, {})
    for (const size of SIZES) {
      const least = lengthOf(await readValues(page, { size }, [LEAST]), LEAST)
      await showWholePage(page)
      const small = (await readTargets(page)).filter(({ isInText, width, height }) => !isInText && Math.min(width, height) < least - 1)
      findings.push(...small.map((target) => ({ what: `${target.name} is smaller than ${LEAST}`, where: `${target.width}px by ${target.height}px at ${size}` })))
    }
  }
  expect(gather(findings)).toEqual([])
}

async function openTargets(page: Page, demo: string, axes: Axes): Promise<Target[]> {
  await openStill(page, demo, axes)
  await watchTargets(page)
  await showWholePage(page)
  return readTargets(page)
}

async function hitEdges(page: Page, { index, name, isTyped, isInText, edges }: Target): Promise<Finding[]> {
  const findings: Finding[] = []
  for (const { side, x, y } of edges) {
    await page.mouse.move(x, y)
    await page.mouse.down()
    const focused = isTyped ? await readFocused(page) : index
    await page.mouse.up()
    const [hit] = await readHits(page)
    const isUnderNextLine = isInText && hit !== undefined && hit !== index
    if (!isUnderNextLine && (hit !== index || focused !== index)) findings.push({ what: `${name} does not answer one pixel from its edge`, where: side })
  }
  return findings
}
