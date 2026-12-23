import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES } from './demo-names'
import { readLimits } from './limits'
import { FINGER, MODES, open, withPage, type Axes } from './open'
import { judgeDisabled, judgeStates } from './state-judge'
import { paintsOfRow, readStateRows } from './state-table'
import { listThings, lookAt, stopMotion, type Thing } from './state-things'

const RULES = { rows: readStateRows(), limits: readLimits() }
const ACCENTS = ['ink', 'blue', 'yellow'] as const

test('states: the test reads every cell of the table of states', () => {
  expect(RULES.rows.flatMap(paintsOfRow).filter(Boolean).length).toBeGreaterThan(RULES.rows.length)
})

for (const name of ELEMENT_NAMES) {
  for (const mode of MODES) {
    test(`${name} looks in every state as the table of states says in ${mode}`, async ({ page }) => {
      const problems: string[] = []
      for (const accent of ACCENTS) {
        for (const thing of await openThings(page, name, { mode, accent })) {
          if (accent !== 'ink' && (thing.look !== 'solid' || thing.isDisabled)) continue
          if (thing.isDisabled) problems.push(...(await judgeDisabled(page, thing)))
          else if (!thing.isBusy) problems.push(...(await judgeStates(page, thing, RULES)))
        }
      }
      expect(problems).toEqual([])
    })
  }

  test(`${name} keeps nothing of a hover after a touch`, ({ browser }) =>
    withPage(browser, FINGER, async (page) => {
      for (const thing of await openThings(page, name, {})) {
        if (thing.isDisabled || thing.isBusy) continue
        const { background, place } = await lookAt(page, thing.box)
        const [left = 0, top = 0] = place.split(' ').map(Number)
        await page.touchscreen.tap(left + 8, top + 8)
        expect((await lookAt(page, thing.box)).background, thing.name).toEqual(background)
      }
    }))
}

async function openThings(page: Page, name: string, axes: Axes): Promise<Thing[]> {
  await open(page, name, axes)
  await stopMotion(page)
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  await page.setViewportSize({ width: page.viewportSize()?.width ?? 0, height })
  return listThings(page)
}
