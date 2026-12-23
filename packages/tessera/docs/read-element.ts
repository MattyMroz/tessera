import type { ElementDoc } from '../src/doc.ts'
import type { NamedType, PartFact } from './api.ts'
import { findDeclaration, type Code } from './code.ts'
import { readDefaults, type Defaults } from './read-defaults.ts'
import { readExample } from './read-example.ts'
import { readMakeup } from './read-makeup.ts'
import { readNamedTypes, type Mention } from './read-named-types.ts'
import { isComponent, readParts, type Part } from './read-parts.ts'
import { readProps, type PropsRead } from './read-props.ts'

export type ElementFacts = {
  readonly parts: readonly PartFact[]
  readonly types: readonly NamedType[]
  readonly blocks: readonly string[]
  readonly elements: readonly string[]
  readonly examples: ReadonlyMap<string, string | undefined>
  readonly clashes: ReadonlyMap<string, readonly string[]>
}

export const PREVIEW = 'Preview'

export function readElement(code: Code, entry: string, demo: string | undefined, doc: ElementDoc): ElementFacts {
  const { files, blocks, elements } = readMakeup(code, entry)
  const parts = readParts(code, entry)
    .filter(isComponent)
    .map((part) => {
      const defaults = readDefaults(code, part, files)
      return { part, defaults, read: readProps(code, part, Object.keys(doc.parts[part.name] ?? {}), defaults) }
    })
  const source = demo === undefined ? undefined : code.parse(demo)
  const shown = [PREVIEW, ...doc.examples.map((example) => example.demo)]
  return {
    parts: parts.map(({ part, read }) => describePart(part, read)),
    types: readNamedTypes(code, parts.flatMap(({ part, read }) => mentionTypes(code, part, read))),
    blocks,
    elements,
    examples: new Map(shown.map((name) => [name, source && readExample(source, name)])),
    clashes: new Map(parts.flatMap(({ part, defaults }) => listClashes(part, defaults))),
  }
}

function describePart({ name, node }: Part, { props, takesNative }: PropsRead): PartFact {
  const visible = new Set(props.flatMap(({ type }) => type.match(/\b\w+\b/g) ?? []))
  const generics = node.typeParameters?.filter((parameter) => visible.has(parameter.name.text)).map((parameter) => parameter.getText())
  return { name, ...(generics?.length && { generics: generics.join(', ') }), props, takesNative }
}

function mentionTypes(code: Code, { node }: Part, { props, symbols }: PropsRead): readonly Mention[] {
  const own = node.getSourceFile()
  const generics = (node.typeParameters ?? []).map((parameter) => ({ text: parameter.getText(), files: [own] }))
  const typed = props.map(({ name, type }) => {
    const symbol = symbols.get(name)
    const declared = symbol && code.isOurs(symbol) ? findDeclaration(symbol)?.getSourceFile() : undefined
    return { text: type, files: declared ? [declared, own] : [own] }
  })
  return [...generics, ...typed]
}

function listClashes({ name }: Part, defaults: Defaults): readonly (readonly [string, readonly string[]])[] {
  return [...defaults].filter(([, values]) => values.length > 1).map(([prop, values]) => [`${name}.${prop}`, values])
}
