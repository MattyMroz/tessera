import type { Table } from './bench-table'
import type { Control } from './bench/values'
import type { Finding } from './findings'
import { standAlone, type Specimen } from './form-hands'
import { settle } from './open'

type Hand = (table: Table, path: string, controls: readonly Control[]) => Promise<Finding[]>

const ENDS = [
  { end: 'End', further: ['End', 'ArrowRight', 'ArrowUp', 'Shift+ArrowUp', 'PageUp'] },
  { end: 'Home', further: ['Home', 'ArrowLeft', 'ArrowDown', 'Shift+ArrowDown', 'PageDown'] },
] as const
const STANDINGS = [
  { who: 'on its own', standing: {} },
  { who: 'led by the app', standing: { isLed: true } },
  { who: 'with a word for its least value', standing: { hasWords: true } },
] as const
const VALUE_WORDS = "[data-slot='value'] [data-block='text']"
const CHOSEN = "[role='option'][aria-selected='true']"

const HANDS: Readonly<Record<string, Hand>> = {
  slider: async (table, path, controls) => [...(await pushOverEnds(table, path)), ...(await writeOnWords(table, path, controls))],
  spinbutton: async (table, path) => [...(await pushOverEnds(table, path)), ...(await writeTheSame(table, path))],
  textbox: writeTheSame,
  radio: chooseAgain,
  combobox: chooseTheSame,
}

export async function judgeCalm(table: Table, { path }: Specimen): Promise<Finding[]> {
  const findings: Finding[] = []
  for (const { who, standing } of STANDINGS) {
    await standAlone(table, { path, ...standing })
    const controls = await listControls(table, path)
    const own = await HANDS[controls[0]?.role ?? '']?.(table, path, controls)
    findings.push(...(own ?? []).map(({ what, where }) => ({ what: `${who} ${what}`, where })))
  }
  return findings
}

async function pushOverEnds(table: Table, path: string): Promise<Finding[]> {
  const findings: Finding[] = []
  for (const { end, further } of ENDS) {
    if (!(await focus(table, path))) return findings
    await table.page.keyboard.press(end)
    await takeSaid(table)
    for (const key of further) {
      await table.page.keyboard.press(key)
      const said = await takeSaid(table)
      if (said.length > 0) findings.push({ what: 'reports a change at its end', where: `${said.join(', ')} after ${end} and ${key}` })
    }
  }
  return findings
}

async function writeOnWords(table: Table, path: string, sliders: readonly Control[]): Promise<Finding[]> {
  const { page } = table
  const findings: Finding[] = []
  for (let place = 0; place < sliders.length; place += 1) {
    const words = page.locator(VALUE_WORDS).nth(place)
    if ((await words.count()) === 0) return findings
    const shown = await words.textContent()
    await words.dblclick()
    await settle(page)
    if (await hasTextbox(table, path)) {
      findings.push(...(await writeInto(table)))
      continue
    }
    await focus(table, path)
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowLeft')
    await settle(page)
    if (await hasTextbox(table, path)) findings.push({ what: 'opens a field to write by itself', where: `an arrow after a double click on "${shown}"` })
  }
  return findings
}

async function writeTheSame(table: Table, path: string): Promise<Finding[]> {
  const isTaken = (await focus(table, path)) && (await table.page.evaluate(() => document.activeElement?.matches(':read-write') === true))
  return isTaken ? writeInto(table) : []
}

async function writeInto(table: Table): Promise<Finding[]> {
  const { page } = table
  const words = await page.evaluate(() => (document.activeElement instanceof HTMLInputElement ? document.activeElement.value : ''))
  await takeSaid(table)
  await page.keyboard.press('ControlOrMeta+a')
  if (words !== '') await page.keyboard.insertText(words)
  await page.keyboard.press('Enter')
  const said = await takeSaid(table)
  return said.length > 0 ? [{ what: 'reports the same value written again', where: `${said.join(', ')} after "${words}"` }] : []
}

async function chooseAgain(table: Table, _: string, controls: readonly Control[]): Promise<Finding[]> {
  const chosen = controls.find(({ state, isOff }) => state === 'true' && !isOff)
  if (!chosen) return []
  await table.page.mouse.click(...chosen.point)
  const said = await takeSaid(table)
  return said.length > 0 ? [{ what: 'reports the chosen one chosen again', where: said.join(', ') }] : []
}

async function chooseTheSame(table: Table, path: string): Promise<Finding[]> {
  const { page } = table
  if (!(await focus(table, path))) return []
  await page.keyboard.press('Enter')
  await settle(page)
  const chosen = page.locator(CHOSEN).filter({ visible: true }).first()
  if ((await chosen.count()) > 0) await chosen.click()
  else await page.keyboard.press('Escape')
  const said = await takeSaid(table)
  return said.length > 0 ? [{ what: 'reports the chosen one chosen again', where: said.join(', ') }] : []
}

async function focus({ bench }: Table, path: string): Promise<boolean> {
  return bench.evaluate((one, wanted) => one.focus(wanted), path)
}

async function hasTextbox(table: Table, path: string): Promise<boolean> {
  return (await listControls(table, path)).some(({ role }) => role === 'textbox')
}

async function listControls({ bench }: Table, path: string): Promise<readonly Control[]> {
  return bench.evaluate((one, wanted) => one.controlsOf(wanted), path)
}

async function takeSaid({ page, bench }: Table): Promise<readonly string[]> {
  await settle(page)
  return bench.evaluate((one) => one.takeSaid())
}
