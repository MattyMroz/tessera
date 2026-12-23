import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { MODES, openStill, showWholePage } from './open'

const OF_WHOLE_PAGE = ['region', 'landmark-one-main', 'page-has-heading-one', 'bypass']
const STAGE = '<main data-demo='
const OFF = "[data-disabled], :disabled, [aria-disabled='true']"
const GUARD = 'data-base-ui-focus-guard'

for (const name of ELEMENT_NAMES) {
  for (const mode of MODES) {
    test(`${name} breaks no rule of axe in ${mode}`, async ({ page }) => {
      const problems: string[] = []
      for (const demo of pagesOf(name)) {
        await openStill(page, demo, { mode })
        await showWholePage(page)
        problems.push(...(await askAxe(page)).map((problem) => `${problem} in ${demo}`))
      }
      expect(problems).toEqual([])
    })
  }
}

async function askAxe(page: Page): Promise<string[]> {
  const { violations, passes } = await new AxeBuilder({ page }).disableRules(OF_WHOLE_PAGE).analyze()
  expect(passes.length).toBeGreaterThan(0)
  const problems: string[] = []
  for (const { id, nodes } of violations) {
    for (const { html, target, failureSummary = '' } of nodes) {
      const isExcused = html.startsWith(STAGE) || html.includes(GUARD) || (id === 'color-contrast' && (await isOff(page, target.join(' '))))
      if (!isExcused) problems.push(`${id}: ${failureSummary.replaceAll(/\s+/g, ' ')} at ${html}`)
    }
  }
  return problems
}

async function isOff(page: Page, selector: string): Promise<boolean> {
  return page.locator(selector).evaluate((words, off) => words.closest(off) !== null, OFF)
}
