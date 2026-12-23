import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { readLimits } from './limits'
import { judgeBars } from './state-bars'
import { FINGER, MODES, openStill, settle, showWholePage, withPage, type Axes } from './open'
import { judgeDisabled, judgeLasting, judgeStates, judgeStill } from './state-judge'
import { paintsOfRow, readStateRows } from './state-table'
import { listThings, readThing, type Thing } from './state-things'

const RULES = { rows: readStateRows(), limits: readLimits() }
const ACCENTS = ['blue', 'yellow'] as const

test.slow(({ browserName }) => browserName === 'webkit', 'WebKit needs several times longer for a picture')

test('states: the test reads every cell of the table of states', () => {
  expect(RULES.rows.flatMap(paintsOfRow).filter(Boolean).length).toBeGreaterThan(RULES.rows.length)
})

for (const name of ELEMENT_NAMES) {
  for (const mode of MODES) {
    test(`${name} looks in every state as the specification says in ${mode}`, async ({ page }) => {
      const problems: string[] = []
      const seen = new Set<string>()
      for (const demo of pagesOf(name)) {
        for (const thing of await openThings(page, demo, { mode })) {
          if (seen.has(thing.key) || thing.isBusy) continue
          seen.add(thing.key)
          if (!(await readThing(thing.box))) await openWhole(page, demo, { mode })
          const judge = thing.isDisabled ? judgeDisabled : thing.isStill ? judgeStill : judgeStates
          problems.push(...(await judge(page, thing, RULES)))
        }
        problems.push(...(await judgeBars(page)))
        for await (const thing of repaintSolids(page, seen)) problems.push(...(await judgeStates(page, thing, RULES)))
      }
      expect(problems).toEqual([])
    })
  }

  test(`${name} keeps nothing of a hover after a touch`, ({ browser }) =>
    withPage(browser, FINGER, async (page) => {
      const problems: string[] = []
      for (const demo of pagesOf(name)) {
        for (const { box, handle, isDisabled, isBusy } of await openThings(page, demo, {})) {
          if (isDisabled || isBusy) continue
          if (!(await readThing(box))) await openWhole(page, demo, {})
          await handle.tap()
          await settle(page)
          const thing = await readThing(box)
          if (thing && !thing.isBusy) problems.push(...(await judgeLasting(page, thing, RULES)))
        }
      }
      expect(problems).toEqual([])
    }))
}

async function openThings(page: Page, demo: string, axes: Axes): Promise<Thing[]> {
  await openWhole(page, demo, axes)
  return listThings(page)
}

async function openWhole(page: Page, demo: string, axes: Axes): Promise<void> {
  await openStill(page, demo, axes)
  await showWholePage(page)
}

async function* repaintSolids(page: Page, seen: Set<string>): AsyncGenerator<Thing> {
  for (const accent of ACCENTS) {
    await page.evaluate((name) => document.documentElement.setAttribute('data-accent', name), accent)
    for (const thing of await listThings(page)) {
      if (thing.look !== 'solid' || thing.isDisabled || thing.isBusy || seen.has(thing.key)) continue
      seen.add(thing.key)
      yield thing
    }
  }
}
