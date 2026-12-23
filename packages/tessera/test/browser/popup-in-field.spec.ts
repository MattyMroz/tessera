import { expect, test } from '@playwright/test'
import { openStillTable } from './bench-table'
import { ELEMENT_NAMES, opensList, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { judgeNested, listOwners } from './popup-steps'
import { takeOffWaiting, type Waiting } from './waiting'

const WAITING: readonly Waiting[] = []

for (const name of ELEMENT_NAMES) {
  test(`${name} keeps the hands in what it opens from a field and from a form`, async ({ page }) => {
    const findings: Finding[] = []
    for (const demo of pagesOf(name).filter((one) => !opensList(one))) {
      const table = await openStillTable(page, demo)
      for (const owner of await listOwners(table, name)) {
        findings.push(...(await judgeNested(table, owner, 'end')), ...(await judgeNested(table, owner, 'form')))
      }
    }
    expect(takeOffWaiting(gather(findings), WAITING, name)).toEqual([])
  })
}
