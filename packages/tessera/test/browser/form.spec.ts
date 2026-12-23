import { expect, test, type Page } from '@playwright/test'
import { openStillTable, type Table } from './bench-table'
import { ELEMENT_NAMES, opensList, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { judgeField } from './form-field'
import { listSpecimens, type Specimen } from './form-hands'
import { judgeRequired } from './form-required'
import { judgeReset } from './form-reset'

import { takeOffWaiting, type Waiting } from './waiting'

type Judge = (table: Table, specimen: Specimen) => Promise<Finding[]>

const RESET_WAITING: readonly Waiting[] = []
const REQUIRED_WAITING: readonly Waiting[] = []
const FIELD_WAITING: readonly Waiting[] = []

for (const name of ELEMENT_NAMES) {
  test(`${name} sends what it shows and takes it back on reset`, async ({ page }) => {
    expect(takeOffWaiting(await judgeAll(page, name, judgeReset), RESET_WAITING, name)).toEqual([])
  })

  test(`${name} stops a form when it is required and empty`, async ({ page }) => {
    expect(takeOffWaiting(await judgeAll(page, name, judgeRequired), REQUIRED_WAITING, name)).toEqual([])
  })

  test(`${name} takes the width, the hint, the error and the switch off from its field`, async ({ page }) => {
    expect(takeOffWaiting(await judgeAll(page, name, judgeField), FIELD_WAITING, name)).toEqual([])
  })
}

async function judgeAll(page: Page, name: string, judge: Judge): Promise<string[]> {
  const findings: Finding[] = []
  for (const demo of pagesOf(name).filter((one) => !opensList(one))) {
    const table = await openStillTable(page, demo, { change: 'names' })
    for (const specimen of await listSpecimens(table, name)) {
      const own = (await judge(table, specimen)).map(({ what, where }) => ({ what: `${specimen.name} ${what}`, where: `${where} at ${specimen.path}` }))
      findings.push(...own)
    }
  }
  return gather(findings)
}
