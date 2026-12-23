import { SymbolFlags, TypeFlags, type Symbol as CodeSymbol, type Type } from 'typescript7/sync'
import type { PropFact } from './api.ts'
import type { Code } from './code.ts'
import { readNeed, type Slot } from './needs.ts'
import type { Defaults } from './read-defaults.ts'
import { typeOfProps, type Part } from './read-parts.ts'
import { writeProp, type Typed } from './write-prop.ts'

type Given = Slot<Type> & Typed

type Shape = ReadonlyMap<string, Given>

export type PropsRead = {
  readonly props: readonly PropFact[]
  readonly symbols: ReadonlyMap<string, CodeSymbol>
  readonly takesNative: boolean
}

export function readProps(code: Code, part: Part, described: readonly string[], defaults: Defaults): PropsRead {
  const props = typeOfProps(code, part)
  if (!props) return { props: [], symbols: new Map(), takesNative: false }
  const attributes = readTagAttributes(code, part)
  const listed = (props.isUnionType() ? props.getTypes() : [props]).map((shape) => shape.getProperties())
  const isListed = (symbol: CodeSymbol): boolean => code.isOwn(symbol) || described.includes(symbol.name)
  const shapes = listed.map((symbols) => openShape(code, [...attributes, ...symbols].filter(isListed)))
  const names = [...new Set(shapes.flatMap((shape) => [...shape.keys()]))]
  const given = names.flatMap((name) => {
    const slots = shapes.flatMap((shape) => shape.get(name) ?? []).filter(isGiven)
    return slots[0] ? [{ name, slots, symbol: slots[0].symbol }] : []
  })
  return {
    props: given.map(({ name, slots }) => {
      const [value] = defaults.get(name) ?? []
      return { name, ...writeProp(code, part, slots), required: readNeedOf(code, name, shapes), ...(value !== undefined && { default: value }) }
    }),
    symbols: new Map(given.map(({ name, symbol }) => [name, symbol])),
    takesNative: attributes.length > 0 || listed.some((symbols) => !symbols.every(code.isOwn)),
  }
}

function readTagAttributes({ checker }: Code, { signature, node }: Part): readonly CodeSymbol[] {
  const [tag] = signature.getTypeParameters().map((parameter) => parameter.getDefault())
  if (!tag?.isStringLiteralType()) return []
  const symbol = checker.getJsxIntrinsicTagNamesAt(node).find(({ name }) => name === tag.value)
  return symbol ? checker.getTypeOfSymbol(symbol).getProperties() : []
}

function openShape({ checker }: Code, symbols: readonly CodeSymbol[]): Shape {
  const types = checker.getTypeOfSymbol(symbols)
  return new Map(
    symbols.flatMap((symbol, index) => {
      const type = types[index]
      return type ? [[symbol.name, { symbol, type, isRequired: !(symbol.flags & SymbolFlags.Optional) }] as const] : []
    }),
  )
}

function readNeedOf(code: Code, name: string, shapes: readonly Shape[]): PropFact['required'] {
  const rules = shapes.map((shape) => new Map([...shape].filter(([key, { symbol }]) => key === name || code.isOwn(symbol))))
  return readNeed(name, rules, code.fits)
}

function isGiven({ type }: Given): boolean {
  return !(type.flags & (TypeFlags.Undefined | TypeFlags.Never))
}
