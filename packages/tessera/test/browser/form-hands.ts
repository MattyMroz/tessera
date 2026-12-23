import type { Page } from '@playwright/test'
import type { Table } from './bench-table'
import type { Standing } from './bench/stand'
import type { Control } from './bench/values'
import { settle } from './open'

export type Specimen = { readonly path: string; readonly name: string; readonly canBeRequired: boolean; readonly canBeSent: boolean }

type Hand = (table: Table, path: string, controls: readonly Control[]) => Promise<boolean>

export const TICKED: ReadonlySet<string | undefined> = new Set(['checkbox', 'switch'])

const WRITTEN = 'written by hand'
const WRITTEN_AS: Readonly<Record<string, string>> = { url: 'https://tessera.example/written', email: 'written@tessera.example' }
const OPEN_CHOICE = "[role='option']:not([aria-selected='true'], [aria-disabled='true'], [data-disabled])"

const HANDS: Readonly<Record<string, Hand>> = {
  checkbox: clickFirst,
  switch: clickFirst,
  radio: ({ page }, _, controls) => clickOne(page, controls.find(({ state, isOff }) => state !== 'true' && !isOff)),
  slider: step,
  spinbutton: step,
  textbox: write,
  combobox: choose,
}

export async function listSpecimens({ bench }: Table, name: string): Promise<Specimen[]> {
  return bench.evaluate((one, element) => {
    const own = one.list().filter((seen) => seen.element === element && seen.isShown && seen.hasValue && one.controlsOf(seen.path).some(({ isOff }) => !isOff))
    return [...new Map(own.map((seen) => [seen.kind, seen])).values()].map(({ path, name: part, canBeRequired, canBeSent }) => ({ path, name: part, canBeRequired, canBeSent }))
  }, name)
}

export async function standAlone({ page, bench }: Table, standing: Standing): Promise<void> {
  await bench.evaluate((one, wanted) => one.stand(wanted), standing)
  await settle(page)
  await bench.evaluate((one) => [one.takeSent(), one.takeSaid()])
}

export async function press({ page }: Table, name: 'Send' | 'Reset'): Promise<void> {
  await page.getByRole('button', { name, exact: true }).click()
  await settle(page)
}

export async function changeByHand(table: Table, path: string): Promise<boolean> {
  const controls = await listControls(table, path)
  const [first] = controls
  if (!first || controls.every(({ isOff }) => isOff)) return false
  const hand = HANDS[first.role]
  if (!hand) throw new Error(`This test has no hand for a ${first.role}, which ${path} is`)
  const isChanged = await hand(table, path, controls)
  await settle(table.page)
  return isChanged
}

export async function emptyByHand(table: Table, path: string): Promise<void> {
  const controls = await listControls(table, path)
  for (const { role, state, point } of controls) {
    if (TICKED.has(role) && state === 'true') await table.page.mouse.click(...point)
  }
  if (controls[0]?.role === 'textbox') await writeOver(table, path, '')
  await table.page.getByRole('button', { name: 'Send', exact: true }).focus()
  await settle(table.page)
}

async function listControls({ bench }: Table, path: string): Promise<readonly Control[]> {
  return bench.evaluate((one, wanted) => one.controlsOf(wanted), path)
}

async function clickFirst({ page }: Table, _: string, controls: readonly Control[]): Promise<boolean> {
  return clickOne(page, controls.find(({ isOff, state }) => !isOff && state !== 'mixed'))
}

async function clickOne(page: Page, control: Control | undefined): Promise<boolean> {
  if (!control) return false
  await page.mouse.click(...control.point)
  return true
}

async function step(table: Table, path: string, [before]: readonly Control[]): Promise<boolean> {
  const { page, bench } = table
  await bench.evaluate((one, wanted) => one.focus(wanted), path)
  await page.keyboard.press('ArrowRight')
  await settle(page)
  const [after] = await listControls(table, path)
  if (after?.state === before?.state) await page.keyboard.press('ArrowLeft')
  return true
}

async function write(table: Table, path: string): Promise<boolean> {
  const isWritten = await writeOver(table, path, WRITTEN)
  if (isWritten) await table.page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur())
  return isWritten
}

async function writeOver({ page, bench }: Table, path: string, words: string): Promise<boolean> {
  const kind = await bench.evaluate((one, wanted) => {
    const isTaken = one.focus(wanted) && document.activeElement?.matches(':read-write')
    return isTaken ? (document.activeElement?.getAttribute('type') ?? 'text') : undefined
  }, path)
  if (kind === undefined) return false
  await page.keyboard.press('ControlOrMeta+a')
  if (words === '') await page.keyboard.press('Delete')
  else await page.keyboard.type(WRITTEN_AS[kind] ?? words)
  return true
}

async function choose({ page, bench }: Table, path: string): Promise<boolean> {
  await bench.evaluate((one, wanted) => one.focus(wanted), path)
  await page.keyboard.press('Enter')
  await settle(page)
  const choice = page.locator(OPEN_CHOICE).filter({ visible: true }).first()
  if ((await choice.count()) === 0) {
    await page.keyboard.press('Escape')
    return false
  }
  await choice.click()
  return true
}
