import type { Table } from './bench-table'
import type { InField } from './bench/in-field'
import type { Finding } from './findings'
import { standAlone, type Specimen } from './form-hands'

const HINT = 'The hint of the field'
const ERROR = 'The error of the field'
const CLOSE = 0.5

export async function judgeField(table: Table, { path }: Specimen): Promise<Finding[]> {
  const findings: Finding[] = []
  await standAlone(table, { path, field: { hint: HINT } })
  const calm = await look(table, path)
  if (!calm.isAsWideAsWords && Math.abs(calm.width - calm.column) > CLOSE) findings.push({ what: 'does not take the width of its field', where: `${calm.width}px of ${calm.column}px` })
  if (!calm.described.includes(HINT)) findings.push({ what: 'does not tell a reader the hint of its field', where: `only "${calm.described}"` })

  await standAlone(table, { path, field: { hint: HINT, error: ERROR } })
  const wrong = await look(table, path)
  if (!wrong.described.includes(ERROR)) findings.push({ what: 'does not tell a reader the error of its field', where: `only "${wrong.described}"` })
  if (!wrong.isInvalid) findings.push({ what: 'is not marked as wrong for a reader', where: 'in a field with an error' })
  if (wrong.isRed === false) findings.push({ what: 'is not red', where: 'in a field with an error' })

  await standAlone(table, { path, field: { disabled: true } })
  const controls = await table.bench.evaluate((one, wanted) => one.controlsOf(wanted), path)
  if (controls.some(({ isOff }) => !isOff)) findings.push({ what: 'can be used', where: 'in a field that is off' })
  const sent = await table.bench.evaluate((one, wanted) => one.sentOf(wanted), path)
  if (sent.length > 0) findings.push({ what: `sends its value`, where: 'in a field that is off' })
  return findings
}


async function look({ bench }: Table, path: string): Promise<InField> {
  return bench.evaluate((one, wanted) => one.lookInField(wanted), path)
}
