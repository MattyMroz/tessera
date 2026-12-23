import { dirname, relative, sep } from 'node:path'
import type { Rule } from 'eslint'
import { read } from '../../../src/eslint/nodes.ts'
import { createModuleGraph, findModule } from './module-graph.ts'

type Place = {
  readonly folder: string
  readonly isShipped: boolean
  readonly isReader: boolean
}

type Problem = 'upward' | 'apart' | 'unshipped' | 'byName'

const PACKAGE = '@mattymroz/tessera'
const FLOORS: readonly string[] = ['pillars', 'theme', 'behavior', 'blocks', 'components']
const BESIDE_CODE = /\.(?:demo|doc|spec|test)\.tsx?$|^doc\.ts$/
const READS_LIKE_AN_APP = /\.demo\.tsx?$/

const graph = createModuleGraph()

export const importDirection: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Let every floor of the library read only the floors under it, without loops.' },
    schema: [{ type: 'object', properties: { source: { type: 'string' } }, required: ['source'], additionalProperties: false }],
    messages: {
      upward: `{{from}} may not read {{to}}. A floor reads only the floors before it: ${FLOORS.join(', ')}, demo.`,
      apart: '{{from}} and {{to}} stand apart: the lint rules run in Node, the floors in the browser.',
      unshipped: '{{to}} never reaches the package, so code that ships cannot read it.',
      byName: `Import {{to}} from ${PACKAGE}, as an app does, or the page holds two copies of it.`,
      bySelf: `Import by a path inside the package, not from ${PACKAGE}.`,
      loop: 'These files import each other: {{way}}.',
      missing: 'No file stands behind "{{specifier}}".',
    },
  },
  create(context) {
    const source = String(read(context.options, '0', 'source'))
    const file = context.filename
    const from = placeOf(source, file)
    graph.refresh(file)

    const check = (node: Rule.Node): void => {
      const specifier = read(node, 'source', 'value')
      if (typeof specifier !== 'string') return
      if (from.isShipped && specifier.startsWith(PACKAGE)) context.report({ node, messageId: 'bySelf' })
      if (!specifier.startsWith('.')) return
      const target = findModule(file, specifier)
      if (!target) return context.report({ node, messageId: 'missing', data: { specifier } })
      const isErased = [read(node, 'importKind'), read(node, 'exportKind')].includes('type')
      const problem = judge(from, placeOf(source, target), isErased)
      if (problem) context.report({ node, messageId: problem, data: { from: shorten(source, file), to: shorten(source, target) } })
      const way = isErased || node.type === 'ImportExpression' ? undefined : graph.findLoop(file, target)
      if (way) context.report({ node, messageId: 'loop', data: { way: [file, ...way].map((one) => shorten(source, one)).join(' → ') } })
    }

    return { ImportDeclaration: check, ExportNamedDeclaration: check, ExportAllDeclaration: check, ImportExpression: check }
  },
}

function shorten(source: string, file: string): string {
  return relative(source, file).replaceAll(sep, '/')
}

function placeOf(source: string, file: string): Place {
  const path = shorten(source, file)
  const isInside = !path.startsWith('../')
  return {
    folder: isInside ? (path.split('/')[0] ?? '') : '',
    isShipped: isInside && !BESIDE_CODE.test(path),
    isReader: READS_LIKE_AN_APP.test(path) || shorten(dirname(source), file).startsWith('../'),
  }
}

function judge(from: Place, to: Place, isErased: boolean): Problem | undefined {
  if (!from.isShipped) return from.isReader && to.isShipped && !isErased ? 'byName' : undefined
  if (!to.isShipped) return 'unshipped'
  const [lower, upper] = [FLOORS.indexOf(to.folder), FLOORS.indexOf(from.folder)]
  if (lower === upper) return undefined
  if (lower < 0 || upper < 0) return 'apart'
  return lower > upper ? 'upward' : undefined
}
