import { expect, test, type Page } from '@playwright/test'
import { finishAll } from './behavior/pill'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { open, showWholePage, type Axes } from './open'
import { catchFlights, markHosts, readTimes, type Host } from './slide-hosts'
import { findFlightsWithoutMotion, judgeChoice, judgeHover, judgeKeys } from './slide-journeys'

for (const name of ELEMENT_NAMES) {
  for (const dir of ['ltr', 'rtl'] as const) {
    test(`${name} carries one highlight from thing to thing, ${dir}`, async ({ page }) => {
      test.slow()
      const findings = await judgeHosts(page, name, { dir }, async (host) => {
        const table = { page, host, times: await readTimes(page) }
        return [...(await judgeHover(table)), ...(await judgeChoice(table)), ...(await judgeKeys(table))]
      })
      expect(gather(findings)).toEqual([])
    })
  }

  test(`${name} moves its highlight at once when motion is off`, async ({ page }) => {
    const findings = await judgeHosts(page, name, { motion: 'off' }, (host) => findFlightsWithoutMotion(page, host))
    expect(gather(findings)).toEqual([])
  })
}

async function judgeHosts(page: Page, name: string, axes: Axes, judge: (host: Host) => Promise<string[]>): Promise<Finding[]> {
  const findings: Finding[] = []
  for (const demo of pagesOf(name)) {
    await open(page, demo, axes)
    await showWholePage(page)
    await catchFlights(page)
    await finishAll(page)
    const hosts = await markHosts(page)
    for (const host of new Map(hosts.toReversed().map((one) => [one.kind, one])).values()) {
      findings.push(...(await judge(host)).map((what) => ({ what, where: host.name })))
    }
  }
  return findings
}
