import type { BlockPartApi, PropFact } from './api.ts'
import type { Code } from './code.ts'
import { readDefaults } from './read-defaults.ts'
import { readMakeup } from './read-makeup.ts'
import { isComponent, readParts, type Part } from './read-parts.ts'
import { readProps } from './read-props.ts'
import { writeProp } from './write-prop.ts'

const TAG = 'as'
const PLACE = /\bReact(?:Node|Element)\b/

export function readBlock(code: Code, entry: string): readonly BlockPartApi[] {
  const { files } = readMakeup(code, entry)
  return readParts(code, entry).map((part) => {
    const facts = isComponent(part) ? readProps(code, part, [], readDefaults(code, part, files)).props : readParameters(code, part)
    const own = facts.filter(({ name }) => name !== TAG)
    return {
      name: part.name,
      places: own.filter(({ type }) => PLACE.test(type)).map(({ name }) => name),
      axes: own.filter(({ type }) => !PLACE.test(type)),
    }
  })
}

function readParameters(code: Code, part: Part): readonly PropFact[] {
  return part.signature.getParameters().map((symbol) => ({
    name: symbol.name,
    ...writeProp(code, part, [{ symbol, type: code.checker.getTypeOfSymbol(symbol) }]),
    required: 'always',
  }))
}
