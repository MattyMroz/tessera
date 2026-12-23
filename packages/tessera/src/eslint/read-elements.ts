import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export type ElementFact = { readonly name: string; readonly isControl: boolean }

const STANDS_IN_A_ROW = /^export (?:function|const) InRow\b/m

export function readElements(folder: string): readonly ElementFact[] {
  const names = existsSync(folder) ? readdirSync(folder) : []
  return names.map((name) => ({ name, isControl: STANDS_IN_A_ROW.test(readDemo(join(folder, name, `${name}.demo.tsx`))) }))
}

function readDemo(file: string): string {
  return existsSync(file) ? readFileSync(file, 'utf8') : ''
}
