import { expect, test, type Page } from '@playwright/test'
import { judgeContrast, judgeWords, readWords } from './color-words'
import { ELEMENT_NAMES, examplesOf } from './demo-names'
import { gather, round, type Finding } from './findings'
import { readLimits } from './limits'
import { MODES, openStill, showWholePage, SIZES } from './open'
import { takePicture } from './picture'
import { readValues } from './pillar-values'
import { SLOT_NAMES, type SlotName } from './slot-names'
import { holdsControl, judgeStand, readStands } from './slot-things'

const LIMITS = readLimits()
const FROM_ELEMENTS = ELEMENT_NAMES.filter((name) => examplesOf(name).includes('InRow')).map((name) => `${name}/InRow`)
const WITHOUT_ROW = ['slots/Icon', 'slots/Spinner', 'slots/Text', 'slots/Link']
const ONLY_AT_END = 'slots/Bare'
const INK = 'ink'
const ACCENTS = ['yellow', 'blue']
const NARROW = 280
const CLOSE = 0.5

for (const thing of [...FROM_ELEMENTS, ...WITHOUT_ROW, ONLY_AT_END]) {
  test(`${thing} stands on the line and can be read in every place`, async ({ page }) => {
    const findings: Finding[] = []
    const unread: string[] = []
    for (const slot of thing === ONLY_AT_END ? (['end'] as const) : SLOT_NAMES) {
      await openStill(page, thing, { in: slot })
      if (slot === 'words' && (await holdsControl(page, slot))) continue
      findings.push(...(await measureSlot(page, slot)))
      unread.push(...(await readSlot(page, thing, slot)))
    }
    expect([...gather(findings), ...unread]).toEqual([])
  })
}

test('a quiet first action stands on the line of the words of an alert', async ({ page }) => {
  await openStill(page, 'button/InRow', { in: 'alert' })
  const words = page.locator("[data-slot='title'] > *, [data-slot='actions'] > :first-child [data-slot='label']")
  const [title, later] = await words.evaluateAll((all) => all.map((one) => one.getBoundingClientRect().left))
  expect(round((later ?? Number.NaN) - (title ?? 0))).toBe(0)
})

test('actions of a narrow surface stand one under another with their words in the middle, below every threshold', async ({ page }) => {
  await page.setViewportSize({ width: NARROW, height: NARROW })
  await openStill(page, 'slots/Stacks')
  const stacks = await page.locator('[data-below]').evaluateAll((all) =>
    all.map((stack) => {
      const words = [...stack.querySelectorAll("[data-slot='label']")].map((label) => label.getBoundingClientRect())
      return { below: stack.getAttribute('data-below'), tops: words.map(({ top }) => top), middles: words.map(({ left, right }) => (left + right) / 2) }
    }),
  )
  expect(stacks.map(({ below }) => below)).toEqual(['side', 'narrow', 'medium', 'wide'])
  for (const { tops, middles } of stacks) {
    expect(tops[1]).toBeGreaterThan(tops[0] ?? Number.NaN)
    expect(Math.abs((middles[1] ?? Number.NaN) - (middles[0] ?? 0))).toBeLessThanOrEqual(CLOSE)
  }
})

async function measureSlot(page: Page, slot: SlotName): Promise<Finding[]> {
  const findings: Finding[] = []
  for (const size of SIZES) {
    await readValues(page, { size }, [])
    const stands = await readStands(page, slot)
    if (stands.length === 0) findings.push({ what: `nothing stands in ${slot}`, where: `at ${size}` })
    findings.push(...stands.flatMap((stand) => judgeStand(stand, slot, `at ${size}`)))
  }
  return findings
}

async function readSlot(page: Page, thing: string, slot: SlotName): Promise<string[]> {
  const unread: string[] = []
  for (const mode of MODES) {
    for (const accent of slot === 'words' ? [INK, ...ACCENTS] : [INK]) {
      await openStill(page, thing, { in: slot, mode, accent })
      await showWholePage(page)
      const [words, picture] = [await readWords(page), await takePicture(page)]
      const problems = accent === INK ? judgeWords(words, picture, LIMITS) : judgeContrast(words, picture, LIMITS.lineRatio)
      unread.push(...problems.map((problem) => `${slot} in ${mode} with ${accent}: ${problem}`))
    }
  }
  return unread
}
