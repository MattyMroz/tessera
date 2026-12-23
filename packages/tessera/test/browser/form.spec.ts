import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, opensList, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { judgeField } from './form-field'
import type { Specimen, Table } from './form-hands'
import { judgeRequired } from './form-required'
import { judgeReset } from './form-reset'
import { holdStill } from './open'
import { onBench, openBench } from './open-bench'
import { takeOffWaiting, type Waiting } from './waiting'

type Judge = (table: Table, specimen: Specimen) => Promise<Finding[]>

const RESET_WAITING: readonly Waiting[] = [
  { number: 6, says: 'Slider on its own shows something else after a reset that the app refused', witness: 'slider' },
  { number: 6, says: 'Slider on its own sends something else after a reset that the app refused' },
  { number: 6, says: 'Slider led by the app', witness: 'slider' },
  { number: 2, says: 'shows something else after a reset,', witness: 'switch' },
  { number: 2, says: 'sends something else after a reset,', witness: 'radio' },
  { number: 2, says: 'does not send what it shows after a reset,', witness: 'checkbox' },
]
const REQUIRED_WAITING: readonly Waiting[] = [{ number: 28, says: 'keeps its error after a reset', witness: 'input' }]
const SILENT_IN_CHROMIUM: Waiting = { number: 41, says: 'stops the form and the browser does not say why', witness: 'switch' }
const FIELD_WAITING: readonly Waiting[] = [
  { number: 8, says: 'Slider does not take the width of its field', witness: 'slider' },
  { number: 9, says: 'InlineEdit does not take the width of its field', witness: 'inline-edit' },
  { number: 9, says: 'does not tell a reader the hint of its field', witness: 'slider' },
  { number: 9, says: 'does not tell a reader the error of its field', witness: 'slider' },
  { number: 9, says: 'is not marked as wrong for a reader', witness: 'inline-edit' },
  { number: 9, says: 'Select is not red', witness: 'select' },
  { number: 9, says: 'InlineEdit can be used', witness: 'inline-edit' },
  { number: 9, says: 'InlineEdit sends its value', witness: 'inline-edit' },
]

for (const name of ELEMENT_NAMES) {
  test(`${name} sends what it shows and takes it back on reset`, async ({ page }) => {
    expect(takeOffWaiting(await judgeAll(page, name, judgeReset), RESET_WAITING, name)).toEqual([])
  })

  test(`${name} stops a form when it is required and empty`, async ({ page, browserName }) => {
    const waiting = browserName === 'chromium' ? [...REQUIRED_WAITING, SILENT_IN_CHROMIUM] : REQUIRED_WAITING
    expect(takeOffWaiting(await judgeAll(page, name, judgeRequired), waiting, name)).toEqual([])
  })

  test(`${name} takes the width, the hint, the error and the switch off from its field`, async ({ page }) => {
    expect(takeOffWaiting(await judgeAll(page, name, judgeField), FIELD_WAITING, name)).toEqual([])
  })
}

async function judgeAll(page: Page, name: string, judge: Judge): Promise<string[]> {
  const findings: Finding[] = []
  for (const demo of pagesOf(name).filter((one) => !opensList(one))) {
    const table = await openTable(page, demo)
    for (const specimen of await listSpecimens(table, name)) {
      const own = (await judge(table, specimen)).map(({ what, where }) => ({ what: `${specimen.name} ${what}`, where: `${where} at ${specimen.path}` }))
      findings.push(...own)
    }
  }
  return gather(findings)
}

async function openTable(page: Page, demo: string): Promise<Table> {
  await openBench(page, demo, { change: 'names' })
  await holdStill(page)
  return { page, bench: await onBench(page) }
}

async function listSpecimens({ bench }: Table, name: string): Promise<Specimen[]> {
  return bench.evaluate((one, element) => {
    const own = one.list().filter((seen) => seen.element === element && seen.isShown && seen.hasValue && one.controlsOf(seen.path).some(({ isOff }) => !isOff))
    return [...new Map(own.map((seen) => [seen.kind, seen])).values()].map(({ path, name: part, canBeRequired }) => ({ path, name: part, canBeRequired }))
  }, name)
}
