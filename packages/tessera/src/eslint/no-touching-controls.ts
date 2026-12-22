import type { Rule } from 'eslint'
import { child, children, classTokens, HOLE, keyName, texts, unwrap, type Node } from './static-values'

const CONTROL = /^@mattymroz\/tessera\/(?:action-button|button|cycle-button|select|toggle)$/
const LAYS_OUT = /(?:^|:)(?:inline-)?(?:flex|grid)$/
const KEEPS_APART = /(?:^|:)(?:gap(?:-[xy])?-|space-[xy]-|justify-(?:between|around|evenly)$)/
const NO_GAP = /(?:^|:)gap(?:-[xy])?-0$/
const TOUCHING = 2

function returned(callback: Node | undefined): Node | undefined {
  const body = child(callback, 'body')
  if (body?.type !== 'BlockStatement') return unwrap(body)
  return unwrap(child(children(body, 'body').find(({ type }) => type === 'ReturnStatement'), 'argument'))
}

function repeated(node: Node): Node | undefined {
  const call = node.type === 'JSXExpressionContainer' ? unwrap(child(node, 'expression')) : undefined
  const callee = call?.type === 'CallExpression' ? unwrap(child(call, 'callee')) : undefined
  return call && callee?.type === 'MemberExpression' && keyName(callee) === 'map' ? returned(children(call, 'arguments')[0]) : undefined
}

export const noTouchingControls: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Keep a gap between controls that stand side by side.' },
    schema: [],
    messages: {
      gap: 'Two controls in this row touch each other. Give the row a gap, for example gap-group, or put them in a ButtonGroup, a Toolbar or a Nav.',
    },
  },
  create(context) {
    const controls = new Set<unknown>()
    const isControl = (node: Node | undefined): boolean => node?.type === 'JSXElement' && controls.has(child(child(node, 'openingElement'), 'name')?.name)
    const countOf = (node: Node): number => (isControl(node) ? 1 : isControl(repeated(node)) ? TOUCHING : 0)
    return {
      ImportDeclaration(raw: unknown) {
        const node = raw as Node
        if (!CONTROL.test(String(child(node, 'source')?.value))) return
        for (const specifier of children(node, 'specifiers')) controls.add(child(specifier, 'local')?.name)
      },
      JSXElement(raw: unknown) {
        const node = raw as Node
        const opening = child(node, 'openingElement')
        const className = children(opening, 'attributes').find((attribute) => child(attribute, 'name')?.name === 'className')
        const written = texts(child(className, 'value'), context.sourceCode)
        const tokens = classTokens(written)
        if (written.some((text) => text.includes(HOLE)) || !tokens.some((token) => LAYS_OUT.test(token))) return
        if (tokens.some((token) => KEEPS_APART.test(token) && !NO_GAP.test(token))) return
        if (children(node, 'children').reduce((sum, item) => sum + countOf(item), 0) >= TOUCHING) context.report({ node: opening as Node, messageId: 'gap' })
      },
    }
  },
}
