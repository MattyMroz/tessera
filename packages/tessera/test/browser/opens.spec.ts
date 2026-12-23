import { expect, test } from '@playwright/test'
import { DEMO_NAMES } from './demo-names'
import { waitForStage } from './open'

for (const name of DEMO_NAMES) {
  test(`${name} is the same on the server and in the browser`, async ({ page }) => {
    const problems: string[] = []
    page.on('pageerror', (error) => problems.push(String(error).split('\n')[0] ?? ''))
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(message.text().split('\n')[0] ?? '')
    })
    for (const dir of ['ltr', 'rtl']) {
      await page.goto(`/?${new URLSearchParams({ demo: name, server: '', dir })}`)
      await waitForStage(page, problems)
      expect(problems, dir).toEqual([])
    }
  })
}
