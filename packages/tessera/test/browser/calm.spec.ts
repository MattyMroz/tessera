import { expect, test } from '@playwright/test'
import { openStillTable } from './bench-table'
import { judgeCalm } from './calm-hands'
import { ELEMENT_NAMES, opensList, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { listSpecimens } from './form-hands'
import { takeOffWaiting, type Waiting } from './waiting'

const WAITING: readonly Waiting[] = [
  { number: 14, says: 'reports a change at its end', witness: 'slider' },
  { number: 14, says: 'reports the same value written again', witness: 'slider' },
  { number: 16, says: 'opens a field to write by itself', witness: 'slider' },
]

for (const name of ELEMENT_NAMES) {
  test(`${name} reports nothing when nothing changes`, async ({ page }) => {
    test.slow()
    const findings: Finding[] = []
    for (const demo of pagesOf(name).filter((one) => !opensList(one))) {
      const table = await openStillTable(page, demo, { change: 'names' })
      for (const specimen of await listSpecimens(table, name)) {
        const own = await judgeCalm(table, specimen)
        findings.push(...own.map(({ what, where }) => ({ what: `${specimen.name} ${what}`, where: `${where} at ${specimen.path}` })))
      }
    }
    expect(takeOffWaiting(gather(findings), WAITING, name)).toEqual([])
  })
}
