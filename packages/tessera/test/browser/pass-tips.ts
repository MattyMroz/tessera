import { CALM, comeTo, findThings, passTime, type Table, type Thing } from './bench-table'
import type { Finding } from './findings'

type Under = {
  readonly nearest: string | undefined
  readonly words: string
  readonly isOfPart: boolean
}

const TRIGGER = '/trigger'
const OWN_TOOLTIP = 'Tooltip'
const TIP = "[role='tooltip']:not([data-closed])"
const WITHOUT_TIP = "[aria-haspopup][aria-expanded='true'], [role='listbox'], [role='separator']:not([tabindex])"
const POPUPS = "[role='dialog'], [role='alertdialog'], [role='menu'], [role='listbox']"

export async function judgeTips(table: Table, name: string): Promise<Finding[]> {
  const findings: Finding[] = []
  for (const thing of await findThings(table, name)) {
    if (thing.name === OWN_TOOLTIP || thing.path.endsWith(TRIGGER)) continue
    await comeTo(table, thing.point)
    await passTime(table, CALM)
    const { nearest, words, isOfPart } = await readUnder(table, thing)
    const isRight = words === thing.path || isOfPart || nearest !== thing.path
    if (!isRight) findings.push({ what: `${thing.name} drops the tooltip around it`, where: `"${words}" at ${thing.path}, ${thing.point.join(', ')}` })
  }
  return findings
}

export async function judgeTriggers(table: Table, name: string): Promise<Finding[]> {
  const { page, bench } = table
  const findings: Finding[] = []
  const triggers = await bench.evaluate(
    (one, { element, end }) =>
      one.list().flatMap(({ path, element: owner, name: part }) => {
        const [point] = one.pointsOf(`${path}${end}`)
        return owner === element && point ? [{ path, name: part, point }] : []
      }),
    { element: name, end: TRIGGER },
  )
  for (const trigger of triggers) {
    await closePopups(table)
    await comeTo(table, trigger.point)
    await page.mouse.down()
    await page.mouse.up()
    await passTime(table, CALM)
    if ((await countPopups(table)) === 0) findings.push({ what: `${trigger.name} does not open from a trigger in a tooltip`, where: trigger.path })
  }
  return findings
}

async function countPopups({ page }: Table): Promise<number> {
  return page.locator(POPUPS).filter({ visible: true }).count()
}

async function closePopups(table: Table): Promise<void> {
  if ((await countPopups(table)) === 0) return
  await table.page.keyboard.press('Escape')
  await passTime(table, CALM)
  await table.page.locator(POPUPS).filter({ visible: true }).waitFor({ state: 'hidden' })
}

async function readUnder({ bench }: Table, { point }: Thing): Promise<Under> {
  return bench.evaluate(
    (one, { x, y, end, tip, silent }) => {
      const listWords = (node: Node): string[] => {
        if (node instanceof Element && node.getAttribute('aria-hidden') === 'true') return []
        return node.hasChildNodes() ? [...node.childNodes].flatMap(listWords) : [node.textContent ?? '']
      }
      const under = document.elementFromPoint(x, y)
      const named = under?.closest('[aria-label]') ?? null
      const [nearest] = one.pathsAt(under).filter((path) => !path.endsWith(end))
      const shown = document.querySelector(tip)
      const words = shown ? listWords(shown).join('') : ''
      const isNamePart = named !== null && one.pathsAt(named.parentElement)[0] === nearest && named.getAttribute('aria-label') === words
      const isCutText = words !== '' && (under?.textContent ?? '').toLowerCase().includes(words.toLowerCase())
      return { nearest, words, isOfPart: isNamePart || isCutText || (under?.closest(silent) ?? null) !== null }
    },
    { x: point[0], y: point[1], end: TRIGGER, tip: TIP, silent: WITHOUT_TIP },
  )
}
