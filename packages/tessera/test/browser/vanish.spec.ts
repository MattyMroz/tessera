import { expect, test, type Page } from '@playwright/test'
import type { Bench } from './bench/bench'
import { ELEMENT_NAMES, opensList, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { passFocus } from './vanish-focus'
import { HOVERS, OPENINGS, openTable, PRESSES, putBack, type Table, type Thing, type Way } from './vanish-ways'
import { takeOffWaiting, type Waiting } from './waiting'

type Case = Thing & { readonly name: string }

const TRIGGER = '[aria-haspopup]:not(:disabled)'
const WAITING: readonly Waiting[] = [
  { number: 1, says: 'the whole page is gone', witness: 'button' },
  { number: 1, says: '--ts-fit-near is ""', witness: 'button' },
  { number: 1, says: '--ts-motion-lead is ""' },
  { number: 23, says: '--ts-motion-press is ""', witness: 'button' },
]
const FOCUS_WAITING: readonly Waiting[] = [{ number: 15, says: 'is lost when it vanishes', witness: 'toggle-group' }]

for (const name of ELEMENT_NAMES) {
  test(`${name} may vanish under the cursor and in a press`, async ({ page }) => {
    test.slow()
    const problems = await vanishAll(page, name, [...HOVERS, ...PRESSES], findThings)
    expect(takeOffWaiting(problems, WAITING, name)).toEqual([])
  })

  test(`${name} may vanish while its list or window opens`, async ({ page }) => {
    expect(await vanishAll(page, name, OPENINGS, findOwners)).toEqual([])
  })

  test(`${name} hands the focus to the next one when it vanishes`, async ({ page }) => {
    const findings: Finding[] = []
    await page.clock.install()
    for (const demo of pagesOf(name)) findings.push(...(await passFocus(await openTable(page, demo), name)))
    expect(takeOffWaiting(gather(findings), FOCUS_WAITING, name)).toEqual([])
  })
}

async function vanishAll(page: Page, name: string, ways: readonly Way[], findCases: (table: Table, name: string) => Promise<Case[]>): Promise<string[]> {
  const findings: Finding[] = []
  await page.clock.install()
  for (const demo of pagesOf(name).filter((one) => ways !== OPENINGS || !opensList(one))) {
    let table = await openTable(page, demo)
    for (const thing of await findCases(table, name)) {
      for (const { how, act } of ways) {
        await act(table, thing)
        const said = await table.bench.evaluate(judgePage)
        findings.push(...said.map((what) => ({ what, where: `${thing.name} at ${thing.path}, taken away ${how}` })))
        await putBack(table)
        const isBack = said.length === 0 && (await table.bench.evaluate((bench, path) => bench.list().some((one) => one.path === path && one.isShown), thing.path))
        if (!isBack) table = await openTable(page, demo)
      }
    }
  }
  return gather(findings)
}

function judgePage(bench: Bench): string[] {
  const said = bench.takeProblems()
  if (!document.querySelector('#root')?.hasChildNodes()) return [...said, 'the whole page is gone']
  if (document.querySelector("[role='dialog']")) return said
  const isLocked = [document.documentElement, document.body].some((one) => getComputedStyle(one).overflow === 'hidden')
  const isHidden = document.querySelector('#root[inert], #root[aria-hidden]') !== null
  return [...said, ...(isLocked ? ['the page does not scroll any more'] : []), ...(isHidden ? ['the page answers nobody any more'] : [])]
}

async function findThings({ bench }: Table, name: string): Promise<Case[]> {
  return bench.evaluate((one, element) => {
    const own = one.list().filter((seen) => seen.element === element && seen.isShown)
    const kinds = new Map(own.toReversed().map((seen) => [seen.kind, seen]))
    return [...kinds.values()].toReversed().flatMap((seen) => one.pointsOf(seen.path).map((point) => ({ path: seen.path, name: seen.name, point })))
  }, name)
}

async function findOwners({ bench }: Table, name: string): Promise<Case[]> {
  return bench.evaluate(
    (one, { element, trigger }) =>
      [...document.querySelectorAll(trigger)].flatMap((node) => {
        const { x, y, width, height } = node.getBoundingClientRect()
        const owner = one.list().find((seen) => seen.element === element && one.pathsAt(node).includes(seen.path))
        return owner ? [{ path: owner.path, name: owner.name, point: [x + width / 2, y + height / 2] as const }] : []
      }),
    { element: name, trigger: TRIGGER },
  )
}
