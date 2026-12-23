import { expect, test, type Page } from '@playwright/test'
import { judgeContrast, readWords } from './color-words'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { walkWithKeys } from './focus-walk'
import { judgeFills, readFills } from './forced-fills'
import { readLimits } from './limits'
import { MODES, openStill, showWholePage, withPage } from './open'
import { takePicture } from './picture'
import { showColor } from './pillar-values'
import { lookAt, readColors } from './state-sight'
import { listThings } from './state-things'

const LIMITS = readLimits()

test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium can show a page in the colors of the system')

for (const name of ELEMENT_NAMES) {
  for (const mode of MODES) {
    test(`${name} can be seen in the ${mode} colors of the system`, ({ browser }) =>
      withPage(browser, { forcedColors: 'active', colorScheme: mode }, async (page) => {
        const problems: string[] = []
        for (const demo of pagesOf(name)) {
          await openStill(page, demo, { mode })
          await showWholePage(page)
          const picture = await takePicture(page)
          problems.push(...judgeFills(await readFills(page), picture, LIMITS.lineRatio), ...judgeContrast(await readWords(page), picture, LIMITS.quietRatio))
          problems.push(...(await judgeChosen(page)), ...(await walkWithKeys(page, demo, { mode }, false)))
        }
        expect(problems).toEqual([])
      }))
  }
}

async function judgeChosen(page: Page): Promise<string[]> {
  const problems: string[] = []
  for (const { name, box, frame, look, isChosen, isDisabled } of await listThings(page)) {
    if (isDisabled || !(isChosen || (frame !== '' && look === 'solid'))) continue
    const { background, letters } = await lookAt(page, box)
    const [ground, ink] = await readColors(box, ['Highlight', 'HighlightText'])
    if (!ground || !ink || !letters) throw new Error(`${name} has no colors to compare`)
    if (showColor(background) !== showColor(ground)) problems.push(`${name} is chosen on ${showColor(background)} instead of ${showColor(ground)}`)
    if (showColor(letters) !== showColor(ink)) problems.push(`${name} is chosen with the letters ${showColor(letters)} instead of ${showColor(ink)}`)
  }
  return problems
}
