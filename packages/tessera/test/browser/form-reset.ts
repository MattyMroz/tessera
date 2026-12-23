import type { Table } from './bench-table'
import type { Control } from './bench/values'
import type { Finding } from './findings'
import { changeByHand, press, standAlone, TICKED, type Specimen } from './form-hands'

type Look = { readonly shown: string; readonly sent: string; readonly mistake: string | undefined }

const WRITTEN: ReadonlySet<string | undefined> = new Set(['textbox', 'slider', 'spinbutton'])


export async function judgeReset(table: Table, specimen: Specimen): Promise<Finding[]> {
  return [...(await sendAndReset(table, specimen, false)), ...(await sendAndReset(table, specimen, true))]
}

async function sendAndReset(table: Table, { path }: Specimen, isLed: boolean): Promise<Finding[]> {
  const { bench } = table
  const findings: Finding[] = []
  const who = isLed ? 'led by the app' : 'on its own'
  const compare = (when: string, given: Look, wanted: Look): void => {
    if (given.shown !== wanted.shown) findings.push({ what: `${who} shows something else ${when}`, where: `"${given.shown}" instead of "${wanted.shown}"` })
    if (given.sent !== wanted.sent) findings.push({ what: `${who} sends something else ${when}`, where: `"${given.sent}" instead of "${wanted.sent}"` })
    if (given.mistake !== undefined) findings.push({ what: `${who} does not send what it shows ${when}`, where: given.mistake })
  }
  await standAlone(table, { path, isLed })
  const start = await look(table, path)
  if (!(await changeByHand(table, path))) return []
  const changed = await look(table, path)
  if (changed.shown === start.shown || changed.sent === start.sent) findings.push({ what: `${who} does not answer to a hand`, where: `"${changed.shown}" is sent as "${changed.sent}"` })
  await bench.evaluate((one) => one.takeSent())
  await press(table, 'Send')
  if ((await bench.evaluate((one) => one.takeSent())).length !== 1) findings.push({ what: `${who} does not let the form go`, where: `with "${changed.shown}"` })

  await bench.evaluate((one) => one.refuseResets(true))
  await press(table, 'Reset')
  compare('after a reset that the app refused', await look(table, path), changed)
  await bench.evaluate((one) => one.refuseResets(false))

  await bench.evaluate((one) => one.takeSaid())
  await press(table, 'Reset')
  compare('after a reset', await look(table, path), isLed ? changed : start)
  const said = await bench.evaluate((one) => one.takeSaid())
  if (isLed && said.length > 0) findings.push({ what: `${who} reports a change when the form is reset`, where: said.join(', ') })
  return findings
}


async function look({ bench }: Table, path: string): Promise<Look> {
  const [controls, sent] = await bench.evaluate((one, wanted) => [one.controlsOf(wanted), one.sentOf(wanted)] as const, path)
  return { shown: controls.map(({ role, state }) => `${role} ${state}`).join(', '), sent: sent.join(', '), mistake: findMistake(controls, sent) }
}

function findMistake(controls: readonly Control[], sent: readonly string[]): string | undefined {
  const states = controls.filter(({ isOff }) => !isOff).map(({ state }) => state)
  const role = controls[0]?.role
  if (WRITTEN.has(role) && states.join() !== sent.join()) return `"${states.join()}" is sent as "${sent.join()}"`
  const ticked = states.filter((state) => state === 'true').length
  return TICKED.has(role) && ticked !== sent.length ? `${ticked} ticked and ${sent.length} sent` : undefined
}
