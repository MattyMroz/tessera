import type { Locator } from '@playwright/test'
import type { Table } from './bench-table'
import type { Nesting } from './bench/nest'
import type { Finding } from './findings'
import { settle } from './open'

export type Owner = { readonly path: string; readonly name: string }

type Say = (what: string, where: string) => Finding

type Hands = { readonly focus: 'trigger' | 'popup' | 'inner' | 'outer' | 'nothing'; readonly outer: string; readonly inner: string; readonly sent: readonly string[] }

const POPUP = "[role='dialog'], [role='alertdialog'], [role='menu'], [role='listbox']"
const WINDOWS: ReadonlySet<string | null> = new Set(['dialog', 'alertdialog'])
const TRIGGER = 'form[data-bench] [aria-haspopup]'
const ROWS = ['menuitem', 'menuitemradio', 'menuitemcheckbox', 'option'].map((role) => `[role='${role}']:not([aria-disabled='true'], [aria-haspopup])`).join(', ')
const PLACES = { end: 'in the end of a field', form: 'in a form' } as const
const NOT_THERE = 'zz'
const WRITTEN = 'abc'

export async function listOwners({ bench }: Table, name: string): Promise<Owner[]> {
  return bench.evaluate(
    (one, { element, popup }) => {
      const triggers = [...document.querySelectorAll("[aria-haspopup]:not(:disabled, [aria-disabled='true'])")].filter((node) => node.closest(popup) === null)
      const owners = triggers.flatMap((node) => one.list().find((seen) => seen.element === element && one.pathsAt(node).includes(seen.path)) ?? [])
      return [...new Map(owners.map((seen) => [seen.kind, { path: seen.path, name: seen.name }])).values()]
    },
    { element: name, popup: POPUP },
  )
}

export async function judgeNested(table: Table, { path, name }: Owner, place: Nesting['place']): Promise<Finding[]> {
  const say: Say = (what, where) => ({ what: `${name} ${PLACES[place]} ${what}`, where: `${where} at ${path}` })
  await nest(table, { path, place })
  if (!(await openPopup(table))) return [say('does not open', 'by a click')]
  const isWindow = WINDOWS.has(await topPopup(table).getAttribute('role'))
  return isWindow ? judgeWindow(table, { path, place }, say) : judgeList(table, say)
}

async function judgeWindow(table: Table, nesting: Nesting, say: Say): Promise<Finding[]> {
  const { page } = table
  const findings: Finding[] = []
  const inner = page.getByRole('textbox', { name: 'Inner' })
  await nest(table, { ...nesting, hasForm: true })
  await openPopup(table)
  const opened = await look(table)
  if (opened.focus !== 'inner') findings.push(say('opens with the focus beside its first field', `on the ${opened.focus}`))
  await inner.click()
  await page.keyboard.type(WRITTEN)
  const typed = await look(table)
  if (typed.outer !== 'outer' || typed.inner !== WRITTEN) findings.push(say('gives the letters to the field under it', `"${typed.outer}" outside and "${typed.inner}" inside`))
  await inner.press('Enter')
  await settle(page)
  const { sent } = await look(table)
  if (sent.length > 0) findings.push(say('sends the form under it', sent.join(', ')))
  await page.getByRole('button', { name: 'Reset inside' }).click()
  const { sent: undone } = await look(table)
  if (undone.length > 0) findings.push(say('resets the form under it', undone.join(', ')))
  return [...findings, ...(await judgeClosing(table, say))]
}

async function judgeList(table: Table, say: Say): Promise<Finding[]> {
  const { page } = table
  const findings: Finding[] = []
  await page.keyboard.type(NOT_THERE)
  const typed = await look(table)
  if (typed.outer !== 'outer') findings.push(say('gives the letters to the field under it', `"${typed.outer}" outside`))
  for (const how of ['by a click', 'by a key'] as const) {
    if ((await topPopup(table).count()) === 0) await openPopup(table)
    const row = topPopup(table).locator(ROWS).filter({ visible: true }).first()
    if ((await row.count()) === 0) break
    await (how === 'by a click' ? row.click() : row.press('Enter'))
    await settle(page)
    const chosen = await look(table)
    if (chosen.focus === 'outer' || chosen.focus === 'nothing') findings.push(say('loses the focus when a row is chosen', `${how} to ${chosen.focus}`))
    if (chosen.sent.length > 0) findings.push(say('sends the form under it', chosen.sent.join(', ')))
  }
  if ((await topPopup(table).count()) === 0) await openPopup(table)
  return [...findings, ...(await judgeClosing(table, say))]
}

async function judgeClosing(table: Table, say: Say): Promise<Finding[]> {
  const before = await look(table)
  await table.page.keyboard.press('Escape')
  await settle(table.page)
  const isOpen = (await topPopup(table).count()) > 0
  const { focus, sent, outer } = await look(table)
  return [
    ...(isOpen ? [say('does not close', 'with Escape')] : []),
    ...(!isOpen && focus !== 'trigger' ? [say('does not give the focus back', `to its trigger but to ${focus}`)] : []),
    ...(sent.length > 0 || outer !== before.outer ? [say('changes the form under it', `when it closes: "${outer}", ${sent.join(', ')}`)] : []),
  ]
}

async function nest({ page, bench }: Table, nesting: Nesting): Promise<void> {
  await bench.evaluate((one, wanted) => one.nest(wanted), nesting)
  await settle(page)
  await bench.evaluate((one) => one.takeSent())
}

async function openPopup(table: Table): Promise<boolean> {
  await table.page.locator(TRIGGER).first().click()
  await settle(table.page)
  return (await topPopup(table).count()) > 0
}

function topPopup({ page }: Table): Locator {
  return page.locator(POPUP).filter({ visible: true }).last()
}

async function look({ bench }: Table): Promise<Hands> {
  return bench.evaluate(
    (one, { popup, trigger }) => {
      const active = document.activeElement
      const valueOf = (name: string): string => {
        const node = document.querySelector(`input[name='${name}']`)
        return node instanceof HTMLInputElement ? node.value : ''
      }
      const name = active?.getAttribute('name') ?? ''
      const focus = active?.closest(popup) ? 'popup' : active?.closest(trigger) ? 'trigger' : 'nothing'
      return { focus: name === 'inner' || name === 'outer' ? name : focus, outer: valueOf('outer'), inner: valueOf('inner'), sent: one.takeSent() } as const
    },
    { popup: POPUP, trigger: TRIGGER },
  )
}
