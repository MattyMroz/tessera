import { expect, test, type Page } from '@playwright/test'
import { CALM, comeTo, findThings, openTable, passTime, type Table, type Thing } from './bench-table'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { recordMotions, takeMotions } from './motion-recorder'
import { judgeMotion, judgeMotionWhenOff, readPace, setOwnTimes, type Pace } from './motion-rules'
import type { Setting } from './open-bench'

type Look = (table: Table, pace: Pace, thing: Thing) => Promise<Finding[]>

const HELD = 20
const A_FRAME_OF_THE_SCREEN = 20
const WHAT_HANGS = "[data-block='box'], [data-block='row'], [data-block='bar'], a, button"

for (const name of ELEMENT_NAMES) {
  test(`${name} takes every time and curve of its motion from the pillar`, async ({ page }) => {
    test.slow()
    await recordMotions(page)
    const findings = await useThings(page, name, {}, async ({ page: own }, pace) => (await takeMotions(own)).flatMap((motion) => judgeMotion(motion, pace)))
    expect(gather(findings)).toEqual([])
  })

  test(`${name} only fades when motion is off`, async ({ page }) => {
    test.slow()
    await recordMotions(page)
    const findings = await useThings(page, name, { motion: 'off' }, async ({ page: own }, pace) => (await takeMotions(own)).flatMap((motion) => judgeMotionWhenOff(motion, pace)))
    expect(gather(findings)).toEqual([])
  })

  test(`${name} never bends what a list or a tooltip hangs on`, async ({ page }) => {
    test.slow()
    const findings = await useThings(page, name, {}, async (table, _, thing) => findBent(table, thing))
    expect(gather(findings)).toEqual([])
  })
}

async function useThings(page: Page, name: string, setting: Setting, look: Look): Promise<Finding[]> {
  const findings: Finding[] = []
  await page.clock.install()
  for (const demo of pagesOf(name)) {
    let { table, pace } = await openPaced(page, demo, setting)
    for (const thing of await findThings(table, name)) {
      const see = async (): Promise<void> => {
        await page.waitForTimeout(A_FRAME_OF_THE_SCREEN)
        findings.push(...(await look(table, pace, thing)).map(({ what, where }) => ({ what, where: `${where} at ${thing.path}` })))
      }
      await comeTo(table, thing.point)
      await passTime(table, CALM)
      await see()
      await page.mouse.down()
      await passTime(table, HELD)
      await see()
      await page.mouse.up()
      await passTime(table, CALM)
      await see()
      await page.keyboard.press('Escape')
      await comeTo(table, [0, 0])
      await see()
      const isThere = await table.bench.evaluate((one, path) => one.list().some((seen) => seen.path === path && seen.isShown), thing.path)
      if (!isThere) ({ table, pace } = await openPaced(page, demo, setting))
    }
  }
  return findings
}

async function openPaced(page: Page, demo: string, setting: Setting): Promise<{ readonly table: Table; readonly pace: Pace }> {
  const table = await openTable(page, demo, setting)
  if (setting.motion !== 'off') await setOwnTimes(page)
  await takeMotions(page)
  return { table, pace: await readPace(page) }
}

async function findBent({ page }: Table, { point, path }: Thing): Promise<Finding[]> {
  const bent = await page.evaluate(
    ({ x, y, hangs }) => {
      const found: string[] = []
      for (let node = document.elementFromPoint(x, y)?.closest(hangs) ?? null; node && node !== document.body; node = node.parentElement) {
        const { scale, translate, rotate, transform } = getComputedStyle(node)
        const isBent = [scale, translate, rotate, transform].some((one) => one !== 'none')
        if (isBent) found.push(`${node.getAttribute('data-block') ?? node.getAttribute('data-part') ?? node.localName} with scale ${scale}, translate ${translate}, rotate ${rotate} and transform ${transform}`)
      }
      return found
    },
    { x: point[0], y: point[1], hangs: WHAT_HANGS },
  )
  return bent.map((where) => ({ what: 'a thing that a list or a tooltip hangs on is bent', where: `${where} at ${path}` }))
}
