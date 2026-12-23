import { passTime, type Table } from './bench-table'
import type { Bench, Seen } from './bench/bench'
import type { Finding } from './findings'
import { putBack, takeAway } from './vanish-ways'

const PLACE_IN_SLOT = /(?:\.[^./]+)+$/
const SENTENCE = 'text'
const CLOSED = "[aria-haspopup][aria-expanded='false']"
const AFTER_OPENING = 700

export async function passFocus(table: Table, name: string): Promise<Finding[]> {
  const { page, bench } = table
  const seen = await bench.evaluate(listUsable)
  const findings: Finding[] = []
  for (const thing of seen.filter(({ element }) => element === name)) {
    const heir = findHeir(seen, thing)
    if (!heir) continue
    for (const isOpen of [false, true]) {
      await bench.evaluate((one, path) => one.focus(path), thing.path)
      if (isOpen && !(await page.evaluate((closed) => document.activeElement?.matches(closed), CLOSED))) continue
      if (isOpen) await page.keyboard.press('Enter')
      await passTime(table, isOpen ? AFTER_OPENING : 0)
      await takeAway(table, thing.path)
      const now = await bench.evaluate((one) => [...one.pathsAt(document.activeElement), document.activeElement?.localName ?? 'nothing'])
      const what = `the focus of a ${thing.name}${isOpen ? ' with an open list or window' : ''} is lost when it vanishes`
      if (!now.includes(heir.path)) findings.push({ what, where: `it goes from ${thing.path} to ${now[0]}, not to ${heir.path}` })
      await putBack(table)
    }
  }
  return findings
}

function listUsable(one: Bench): Seen[] {
  const layer = [...document.querySelectorAll("[data-block='layer']")].at(-1)
  const behind = [...document.querySelectorAll('a, button, input, [tabindex]')].filter((node) => layer && !layer.contains(node))
  const pathsBehind = new Set(behind.flatMap((node) => one.pathsAt(node)))
  return one.list().filter(({ path, isShown }) => isShown && !pathsBehind.has(path) && one.focus(path))
}

function findHeir(seen: readonly Seen[], thing: Seen): Seen | undefined {
  const slotOf = (path: string): string => path.replace(PLACE_IN_SLOT, '')
  if (thing.holder === undefined || seen.some(({ path, element }) => path === thing.holder && element === SENTENCE)) return undefined
  const inSlot = seen.filter(({ holder, path }) => holder === thing.holder && slotOf(path) === slotOf(thing.path))
  const beside = inSlot.filter(({ path }) => !inSlot.some((outer) => path.startsWith(`${outer.path}.`)))
  const place = beside.findIndex(({ path }) => path === thing.path)
  return place === -1 ? undefined : (beside[place + 1] ?? beside[place - 1])
}
