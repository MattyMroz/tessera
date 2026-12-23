import { expect, test } from '@playwright/test'
import { openTable, type Table } from './bench-table'
import type { Seen } from './bench/bench'
import { ELEMENT_NAMES, opensList, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { judgeTips, judgeTriggers } from './pass-tips'
import { takeOffWaiting, type Waiting } from './waiting'

type Passed = Seen & { readonly isRefFocusable: boolean | undefined }

const ROOT_OF_APP = 'Tessera'
const WAITING: readonly Waiting[] = [
  { number: 11, says: 'Dialog drops a native attribute', witness: 'dialog' },
  { number: 11, says: 'Select drops a native attribute', witness: 'select' },
  { number: 11, says: 'Tooltip drops a native attribute', witness: 'tooltip' },
  { number: 11, says: 'Menu drops a native attribute', witness: 'menu' },
  { number: 42, says: 'MenuGroup drops a native attribute', witness: 'menu' },
  { number: 42, says: 'MenuRadioGroup drops a native attribute', witness: 'menu' },
  { number: 42, says: 'MenuSubmenu drops a native attribute', witness: 'menu' },
  { number: 42, says: 'MenuLine drops a native attribute', witness: 'menu' },
  { number: 43, says: 'Slider does not take the focus from its ref', witness: 'slider' },
]
const TIP_WAITING: readonly Waiting[] = [
  { number: 11, says: 'Checkbox drops the tooltip around it', witness: 'checkbox' },
  { number: 11, says: 'Radio drops the tooltip around it', witness: 'radio' },
  { number: 11, says: 'Switch drops the tooltip around it', witness: 'switch' },
  { number: 11, says: 'Dialog drops the tooltip around it', witness: 'dialog' },
  { number: 11, says: 'Dialog does not open from a trigger in a tooltip', witness: 'dialog' },
  { number: 11, says: 'Select drops the tooltip around it', witness: 'select' },
  { number: 11, says: 'Menu drops the tooltip around it', witness: 'menu' },
  { number: 11, says: 'Menu does not open from a trigger in a tooltip', witness: 'menu' },
  { number: 42, says: 'MenuGroup drops the tooltip around it' },
  { number: 42, says: 'MenuRadioGroup drops the tooltip around it' },
]

for (const name of ELEMENT_NAMES) {
  test(`${name} hands a ref and a native attribute on to one node`, async ({ page }) => {
    await page.clock.install()
    const findings: Finding[] = []
    const unseen = new Set<string>()
    for (const [place, demo] of pagesOf(name).entries()) {
      const table = await openTable(page, demo, { change: 'pass' })
      if (place === 0) for (const part of await table.bench.evaluate((one, element) => one.partsOf(element), name)) unseen.add(part)
      for (const thing of await listPassed(table, name)) {
        unseen.delete(thing.name)
        findings.push(...judgePassed(thing))
      }
    }
    unseen.delete(ROOT_OF_APP)
    findings.push(...[...unseen].map((part) => ({ what: `no example shows a ${part}`, where: name })))
    expect(takeOffWaiting(gather(findings), WAITING, name)).toEqual([])
  })

  test(`${name} stands in a tooltip`, async ({ page }) => {
    test.slow()
    await page.clock.install()
    const findings: Finding[] = []
    for (const demo of pagesOf(name)) {
      findings.push(...(await judgeTips(await openTable(page, demo, { change: 'tip' }), name)))
      if (!opensList(demo)) findings.push(...(await judgeTriggers(await openTable(page, demo, { change: 'trigger-tip' }), name)))
    }
    expect(takeOffWaiting(gather(findings), TIP_WAITING, name)).toEqual([])
  })
}

async function listPassed({ bench }: Table, name: string): Promise<Passed[]> {
  return bench.evaluate((one, element) => {
    const own = one.list().filter((seen) => seen.element === element && seen.isShown)
    return own.map((seen) => ({ ...seen, isRefFocusable: one.focusByRef(seen.path) }))
  }, name)
}

function judgePassed({ name, path, marks, isRefOnMark, isRefFocusable }: Passed): Finding[] {
  if (marks === 0) return [{ what: `${name} drops a native attribute`, where: path }]
  if (marks > 1) return [{ what: `${name} writes a native attribute on ${marks} nodes`, where: path }]
  if (isRefFocusable === false) return [{ what: `${name} does not take the focus from its ref`, where: path }]
  const isRight = isRefFocusable ?? isRefOnMark
  return isRight ? [] : [{ what: `${name} gives its ref no node, or another one`, where: path }]
}
