import type { Rule } from 'eslint'
import type { ElementFact } from './read-elements.ts'
import { elementOf, readImports } from './imports.ts'
import { childOf, childrenOf, isNativeTag, read, tagOf, type Node } from './nodes.ts'

type Thing = 'control' | 'other'

const REPEATS = /^(?:map|flatMap)$/

export function noTouchingControls(elements: readonly ElementFact[]): Rule.RuleModule {
  const controls = new Set(elements.flatMap(({ name, isControl }) => (isControl ? [name] : [])))
  return {
    meta: {
      type: 'problem',
      docs: { description: 'Keep a Group or a track around controls that stand next to each other.' },
      schema: [],
      messages: { touching: 'Controls touch each other in <{{tag}}>. Put them in a Group, or in one track such as ButtonGroup or Toolbar.' },
    },
    create(context) {
      const imports = readImports(context.sourceCode.ast)

      const listThings = (node: Node | undefined): readonly Thing[] => {
        if (!node || isBlank(node)) return []
        if (node.type === 'JSXFragment') return childrenOf(node, 'children').flatMap(listThings)
        if (node.type === 'JSXExpressionContainer') return listThings(childOf(node, 'expression'))
        if (node.type === 'LogicalExpression') return listThings(childOf(node, 'right'))
        if (node.type === 'ConditionalExpression') return listLonger(listThings(childOf(node, 'consequent')), listThings(childOf(node, 'alternate')))
        if (node.type === 'CallExpression' && REPEATS.test(String(read(node, 'callee', 'property', 'name')))) {
          const once = listThings(returnedBy(childOf(node, 'arguments', '0')))
          return [...once, ...once]
        }
        return [controls.has(elementOf(imports, childOf(node, 'openingElement')) ?? '') ? 'control' : 'other']
      }

      return {
        JSXElement(node: Rule.Node) {
          const tag = tagOf(childOf(node, 'openingElement'))
          if (!isNativeTag(tag)) return
          const things = childrenOf(node, 'children').flatMap(listThings)
          const isTouching = things.some((thing, index) => thing === 'control' && things[index + 1] === 'control')
          if (isTouching) context.report({ node, messageId: 'touching', data: { tag } })
        },
      }
    },
  }
}

function listLonger(one: readonly Thing[], other: readonly Thing[]): readonly Thing[] {
  return one.length >= other.length ? one : other
}

function returnedBy(callback: Node | undefined): Node | undefined {
  const body = childOf(callback, 'body')
  if (body?.type !== 'BlockStatement') return body
  return childOf(
    childrenOf(body, 'body').find(({ type }) => type === 'ReturnStatement'),
    'argument',
  )
}

function isBlank(node: Node): boolean {
  const text = node.type === 'JSXExpressionContainer' ? childOf(node, 'expression') : node
  if (text?.type !== 'JSXText' && text?.type !== 'Literal') return false
  return String(read(text, 'value')).trim() === ''
}
