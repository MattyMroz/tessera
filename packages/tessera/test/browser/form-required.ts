import type { Page } from '@playwright/test'
import type { Table } from './bench-table'
import type { Finding } from './findings'
import { changeByHand, emptyByHand, press, standAlone, type Specimen } from './form-hands'
import { colorAt, takePicture } from './picture'

const HINT = 'The hint of the field'
const SENT = 'after the form was sent'
const LEFT = 'after a hand emptied it and left'
const SIGN = { most: 60, tries: 15, wait: 100 } as const

export async function judgeRequired(table: Table, { path, canBeRequired }: Specimen): Promise<Finding[]> {
  if (!canBeRequired) return []
  await standAlone(table, { path, isEmpty: true, isRequired: true, field: { hint: HINT } })
  if (!(await isEmpty(table, path))) return []
  const findings = await judgeStopped(table, path)
  if (!(await changeByHand(table, path))) return findings
  await press(table, 'Send')
  if ((await takeSent(table)).length !== 1) findings.push({ what: 'still stops the form when it is filled in', where: 'after a hand changed it' })
  return [...findings, ...(await judgeLeftEmpty(table, path))]
}

async function judgeStopped(table: Table, path: string): Promise<Finding[]> {
  const findings: Finding[] = []
  await press(table, 'Send')
  const sent = await takeSent(table)
  const { hasFocus } = await table.bench.evaluate((one, wanted) => one.lookInField(wanted), path)
  if (sent.length > 0) return [{ what: 'goes away empty although it is required', where: sent.join(', ') }]
  if (!hasFocus) findings.push({ what: 'does not take the focus when it stops the form', where: SENT })
  if (!(await seesSignOfBrowser(table.page))) findings.push({ what: 'stops the form and the browser does not say why', where: SENT })
  return findings
}

async function judgeLeftEmpty(table: Table, path: string): Promise<Finding[]> {
  const findings: Finding[] = []
  await emptyByHand(table, path)
  if (!(await isEmpty(table, path))) return []
  const left = await table.bench.evaluate((one, wanted) => one.lookInField(wanted), path)
  if (left.error === '') findings.push({ what: 'does not say in its field that it is required', where: LEFT })
  else if (!left.described.includes(left.error)) findings.push({ what: 'does not tell a reader that it is required', where: `"${left.described}" does not have "${left.error}"` })
  if (!left.isInvalid) findings.push({ what: 'is not marked as wrong for a reader when it is required', where: LEFT })
  if (left.isRed === false) findings.push({ what: 'is not red when it is required', where: LEFT })
  await press(table, 'Reset')
  const { error, isInvalid } = await table.bench.evaluate((one, wanted) => one.lookInField(wanted), path)
  if (error !== '' || isInvalid) findings.push({ what: 'keeps its error after a reset', where: `"${error}"` })
  return findings
}

async function isEmpty({ bench }: Table, path: string): Promise<boolean> {
  return (await bench.evaluate((one, wanted) => one.sentOf(wanted), path)).every((value) => value === '')
}

async function takeSent({ bench }: Table): Promise<readonly string[]> {
  return bench.evaluate((one) => one.takeSent())
}

async function seesSignOfBrowser(page: Page): Promise<boolean> {
  if (page.context().browser()?.browserType().name() !== 'chromium') return true
  for (let tries = 0; tries < SIGN.tries; tries += 1) {
    if ((await countSign(page)) > SIGN.most) return true
    await page.waitForTimeout(SIGN.wait)
  }
  return false
}

async function countSign(page: Page): Promise<number> {
  const picture = await takePicture(page)
  let count = 0
  for (let at = 0; at < picture.width * picture.height; at += 1) {
    const [red, green, blue] = colorAt(picture, at % picture.width, Math.floor(at / picture.width))
    if (red > 0.88 && green > 0.3 && green < 0.45 && blue < 0.1) count += 1
  }
  return count
}
