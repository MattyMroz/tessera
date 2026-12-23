import { dirname } from 'node:path'
import { API, SymbolFlags, TypeFlags, TypeFormatFlags, type Checker, type Program, type Symbol as CodeSymbol, type Type } from 'typescript7/sync'
import type { Node, SourceFile } from 'typescript7/ast'
import { quote } from './literals.ts'

const BASE_UI = '/node_modules/@base-ui/react/'
const FULL_TEXT = TypeFormatFlags.NoTruncation | TypeFormatFlags.UseSingleQuotesForStringLiteralType
const FULL_BODY = FULL_TEXT | TypeFormatFlags.InTypeAlias | TypeFormatFlags.MultilineObjectLiterals
const ELEMENT = 'ReactElement<unknown, string | JSXElementConstructor<any>>'

export type Library = {
  readonly source: string
  readonly config: string
}

export type Code = {
  readonly program: Program
  readonly checker: Checker
  readonly parse: (file: string) => SourceFile
  readonly isOurs: (symbol: CodeSymbol) => boolean
  readonly isOwn: (symbol: CodeSymbol) => boolean
  readonly fits: (given: Type, expected: Type) => boolean
  readonly writeType: (type: Type) => string
}

export function withCode<Result>({ source, config }: Library, files: readonly string[], read: (code: Code) => Result): Result {
  const api = new API({ cwd: dirname(config) })
  try {
    const program = api.createProgram(files, api.parseConfigFile(config).options)
    const { checker } = program.getProject()
    const ours = api.getCanonicalFileName(`${source}/`)
    const isOurs = (symbol: CodeSymbol): boolean => symbol.declarations.some(({ path }) => path.startsWith(ours))
    return read({
      program,
      checker,
      parse: (file) => api.createSourceFileFromFile(file).sourceFile,
      isOurs,
      isOwn: (symbol) => isOurs(symbol) || symbol.declarations.some(({ path }) => path.includes(BASE_UI)),
      fits: remember(
        (given, expected) => `${given.id} ${expected.id}`,
        (given, expected) => checker.isTypeAssignableTo(given, expected),
      ),
      writeType: remember(
        ({ id }) => `${id}`,
        (type) => writeType(checker, type),
      ),
    })
  } finally {
    api.close()
  }
}

function remember<Input extends readonly unknown[], Answer>(nameOf: (...input: Input) => string, ask: (...input: Input) => Answer) {
  const answers = new Map<string, { readonly answer: Answer }>()
  return (...input: Input): Answer => {
    const name = nameOf(...input)
    const known = answers.get(name) ?? { answer: ask(...input) }
    answers.set(name, known)
    return known.answer
  }
}

export function writeBody({ checker }: Code, type: Type): string {
  return writeWith(checker, type, FULL_BODY).replaceAll('    ', '  ')
}

export function followAlias({ checker }: Code, symbol: CodeSymbol): CodeSymbol {
  return symbol.flags & SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
}

export function findDeclaration(symbol: CodeSymbol): Node | undefined {
  return symbol.declarations[0]?.resolve()
}

function writeType(checker: Checker, type: Type): string {
  const members = type.isUnionType() ? type.getTypes().filter(({ flags }) => !(flags & TypeFlags.Undefined)) : [type]
  const [only, ...others] = members
  if (!only) return writeWith(checker, type, FULL_TEXT)
  if (others.length === 0) return writeWith(checker, readTagLimit(only) ?? only, FULL_TEXT)
  const values = members.flatMap((member) => (member.isStringLiteralType() ? quote(member.value) : member.isNumberLiteralType() ? String(member.value) : []))
  return values.length === members.length ? values.join(' | ') : writeWith(checker, type, FULL_TEXT).replace(/ \| undefined$/, '')
}

function readTagLimit(type: Type): Type | undefined {
  return type.isTypeParameter() && type.getDefault()?.isStringLiteralType() ? type.getConstraint() : undefined
}

function writeWith(checker: Checker, type: Type, flags: TypeFormatFlags): string {
  return checker.typeToString(type, undefined, flags).replaceAll(ELEMENT, 'ReactElement')
}
