import { resolve } from 'node:path'
import { createFileSystemLayer } from 'typescript7/fs'
import { API } from 'typescript7/sync'

export type Uses = Readonly<Record<string, string>>

const PACKAGE = resolve(import.meta.dirname, '../..')
const FILE = resolve(PACKAGE, 'test/guards/uses.tsx')

export function judgeTypes(header: readonly string[], good: Uses, bad: Uses): string[] {
  const uses = [...Object.entries(good), ...Object.entries(bad)]
  const text = [...header, ...uses.map(([, use], place) => `export const use${place} = ${use}`)].join('\n')
  const errors = readErrors(text)
  const errorOf = (name: string): string | undefined => errors.get(header.length + uses.findIndex(([other]) => other === name))
  const known = new Set(uses.map((_, place) => header.length + place))
  return [
    ...[...errors].filter(([line]) => !known.has(line)).map(([line, error]) => `line ${line} outside the uses: ${error}`),
    ...Object.keys(good).flatMap((name) => (errorOf(name) === undefined ? [] : [`${name} is refused: ${errorOf(name)}`])),
    ...Object.keys(bad).flatMap((name) => (errorOf(name) === undefined ? [`${name} is taken`] : [])),
  ]
}

function readErrors(text: string): ReadonlyMap<number, string> {
  using api = new API({ cwd: PACKAGE })
  const { options } = api.parseConfigFile(resolve(PACKAGE, 'tsconfig.json'))
  const { operation } = api.createSnapshot({
    fileSystem: createFileSystemLayer([[FILE, text]]),
    createPrograms: [{ rootFiles: [FILE], compilerOptions: options }],
  })
  const found = operation.createdPrograms[0].getSemanticDiagnostics(FILE)
  return new Map(found.map(({ startPosition, text: words }) => [startPosition?.line ?? -1, words]))
}
