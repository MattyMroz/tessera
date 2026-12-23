import type { Rule } from 'eslint'
import { elementOf, readImports } from './imports.ts'
import { childOf, childrenOf, read, tagOf, valueOf, type Node } from './nodes.ts'

const OUTSIDE_SPACE = /^(?:margin|padding)|^[mp][xytrblse]?$/
const NAMED_SPACE = /^(?:gap|rowGap|columnGap|inset|space|spacing)$/
const NUMBER = /^-?\d/
const HARD_SPACE = /^\s*[\u00a0\u2000-\u200a\u3000][\s\u00a0\u2000-\u200a\u3000]*$/

export const noOwnSpacing: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Take the space between things from the gap of Group.' },
    schema: [],
    messages: {
      distance: '"{{name}}" is a distance of your own. Put the things in a Group and give its gap a name: seam, inset, gap, near, stack, section or pad.',
      spacer: 'An empty line or a hard space is a distance of your own. Put the things in a Group: it keeps the space between them.',
    },
  },
  create(context) {
    const imports = readImports(context.sourceCode.ast)
    return {
      JSXAttribute(node: Rule.Node) {
        const name = String(read(node, 'name', 'name'))
        if (elementOf(imports, childOf(node, 'parent')) === undefined) return
        const isOwn = OUTSIDE_SPACE.test(name) || (NAMED_SPACE.test(name) && NUMBER.test(String(valueOf(node))))
        if (isOwn) context.report({ node, messageId: 'distance', data: { name } })
      },
      'JSXElement[openingElement.name.name="br"]'(node: Rule.Node) {
        if (!childrenOf(node, 'parent', 'children').some(isText)) context.report({ node, messageId: 'spacer' })
      },
      JSXText(node: Rule.Node) {
        const isAlone = childrenOf(node, 'parent', 'children').every((child) => child === node || tagOf(childOf(child, 'openingElement')) === 'br')
        if (isAlone && HARD_SPACE.test(String(read(node, 'value')))) context.report({ node, messageId: 'spacer' })
      },
    }
  },
}

function isText(child: Node): boolean {
  if (child.type === 'JSXText') return String(read(child, 'value')).trim() !== ''
  return child.type === 'JSXExpressionContainer' && childOf(child, 'expression')?.type !== 'JSXEmptyExpression'
}
