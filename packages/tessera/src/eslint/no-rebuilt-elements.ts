import type { Rule } from 'eslint'
import type { ElementFact } from './read-elements.ts'
import { INPUT_TYPES, ROLES, TAGS } from './html-words.ts'
import { attributeOf, isNativeTag, tagOf } from './nodes.ts'

const HIDDEN = 'hidden'

export function noRebuiltElements(elements: readonly ElementFact[]): Rule.RuleModule {
  const names = new Set(elements.map(({ name }) => name))
  return {
    meta: {
      type: 'problem',
      docs: { description: 'Use the element of Tessera instead of a native tag or a role with the same job.' },
      schema: [],
      messages: {
        rebuilt: '{{written}} has its Tessera element. Import it from @mattymroz/tessera/{{element}}, so it looks and behaves like all the others.',
      },
    },
    create(context) {
      return {
        JSXOpeningElement(node: Rule.Node) {
          const tag = tagOf(node)
          if (!isNativeTag(tag)) return
          const role = attributeOf(node, 'role')
          const byRole = typeof role === 'string' ? ROLES[role] : undefined
          const element = byRole ?? findElement(tag, attributeOf(node, 'type'))
          if (element === undefined || !names.has(element)) return
          const written = byRole === undefined ? `<${tag}>` : `<${tag} role="${String(role)}">`
          context.report({ node, messageId: 'rebuilt', data: { written, element } })
        },
      }
    },
  }
}

function findElement(tag: string, type: unknown): string | undefined {
  if (tag !== 'input' || typeof type !== 'string') return TAGS[tag]
  return type === HIDDEN ? undefined : (INPUT_TYPES[type] ?? TAGS[tag])
}
