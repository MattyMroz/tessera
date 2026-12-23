import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { readStop } from './focus-rings'
import { findWay, judgeStop, LIST, openWhole, walkWithKeys } from './focus-walk'
import { readTargets, watchTargets } from './hit-targets'
import { MODES, openStill, settle } from './open'

const ROWS = "[role^='menuitem'], [role='option']"
const TRIGGERS = "[aria-haspopup='menu'], [aria-haspopup='listbox']"
const REMOVALS = [
  {
    demo: 'tag/Preview',
    steps: [
      { gone: 'Remove Fantasy', next: 'Remove School' },
      { gone: 'Remove Trains', next: 'Bring back' },
    ],
  },
] as const

for (const name of ELEMENT_NAMES) {
  for (const mode of MODES) {
    test(`${name} shows where the keyboard is in ${mode}`, async ({ page, browserName }) => {
      const problems: string[] = []
      for (const demo of pagesOf(name)) problems.push(...(await walkWithKeys(page, demo, { mode }, browserName === 'webkit')))
      expect(problems).toEqual([])
    })
  }

  test(`${name} shows no ring after a mouse`, async ({ page }) => {
    const problems: string[] = []
    for (const demo of pagesOf(name)) problems.push(...(await walkWithMouse(page, demo)), ...(await walkOverRows(page, demo)))
    expect(problems).toEqual([])
  })
}

for (const { demo, steps } of REMOVALS) {
  test(`${demo} hands the focus to the next thing`, async ({ page }) => {
    await openStill(page, demo)
    for (const { gone, next } of steps) {
      await page.getByRole('button', { name: gone }).press('Enter')
      await expect(page.getByRole('button', { name: next })).toBeFocused()
    }
  })
}

async function walkWithMouse(page: Page, demo: string): Promise<string[]> {
  const outlines = { ...(await openWhole(page, demo, {})), around: '', inside: '' }
  if ((await page.locator(LIST).count()) > 0) return []
  await findWay(page)
  await watchTargets(page)
  const problems: string[] = []
  for (const { center } of await readTargets(page)) {
    await page.mouse.click(center.x, center.y)
    const stop = await readStop(page)
    if (stop) problems.push(...judgeStop(stop, outlines))
  }
  return problems
}

async function walkOverRows(page: Page, demo: string): Promise<string[]> {
  const outlines = { ...(await openWhole(page, demo, {})), around: '', inside: '' }
  if ((await page.locator(LIST).count()) > 0) return []
  const problems: string[] = []
  const rows = page.locator(ROWS).filter({ visible: true })
  for (const trigger of await page.locator(TRIGGERS).all()) {
    if (await trigger.isDisabled()) continue
    await trigger.click()
    await settle(page)
    for (const row of [rows.first(), rows.last()]) {
      await row.hover({ force: true })
      const stop = await readStop(page)
      problems.push(...(stop ? judgeStop(stop, outlines) : [`nothing has the focus in a list of ${demo}`]))
    }
    await page.keyboard.press('Escape')
    await settle(page)
  }
  return problems
}
