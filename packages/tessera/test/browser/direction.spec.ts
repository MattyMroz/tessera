import { expect, test, type Page } from '@playwright/test'
import { openStillTable } from './bench-table'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { dragSliders, listPopups } from './direction-hand'
import { markWalkers, walkByKeys, type Direction } from './direction-walk'
import { gather, type Finding } from './findings'
import { showWholePage } from './open'
import type { Setting } from './open-bench'

type Stand = { readonly where: string; readonly setting: Setting; readonly wanted: Direction }

const GROUPS: readonly Stand[] = [
  { where: 'on a page from the left', setting: { dir: 'ltr' }, wanted: 'ltr' },
  { where: 'on a page from the right', setting: { dir: 'rtl' }, wanted: 'rtl' },
  { where: 'in a Group from the right', setting: { dir: 'ltr', island: 'rtl' }, wanted: 'rtl' },
  { where: 'in a Group from the left on a page from the right', setting: { dir: 'rtl', island: 'ltr' }, wanted: 'ltr' },
]
const PLAIN: Stand = { where: 'in a plain part from the left on a page from the right', setting: { dir: 'rtl', island: 'ltr', plain: 'yes' }, wanted: 'ltr' }

for (const name of ELEMENT_NAMES) {
  test(`${name} goes where the arrow and the hand go`, async ({ page }) => {
    test.slow()
    const findings: Finding[] = []
    for (const stand of [...GROUPS, PLAIN]) findings.push(...(await walkPages(page, name, stand)))
    expect(gather(findings)).toEqual([])
  })
}

async function walkPages(page: Page, name: string, stand: Stand): Promise<Finding[]> {
  const findings: Finding[] = []
  for (const demo of pagesOf(name)) {
    const table = await openStillTable(page, demo, stand.setting)
    await showWholePage(page)
    const count = await markWalkers(table, name)
    const byKeys = stand === PLAIN ? [] : [...(await listPopups(table, stand.wanted)), ...(await walkByKeys(table, count, stand.wanted))]
    const own = [...byKeys, ...(await dragSliders(table, count))]
    findings.push(...own.map(({ what, where }) => ({ what: `${what} ${stand.where}`, where: `${where} in ${demo}` })))
  }
  return findings
}
