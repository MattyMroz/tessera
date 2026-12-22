import type { Rule } from 'eslint'
import { child, children, texts, type Node } from './static-values'

const ELEMENTS: ReadonlyMap<string, string> = new Map([
  ['button', 'button'],
  ['input', 'input'],
  ['textarea', 'textarea'],
  ['select', 'select'],
  ['dialog', 'dialog'],
  ['details', 'accordion'],
  ['progress', 'progress'],
  ['meter', 'meter'],
  ['table', 'table'],
  ['img', 'picture'],
  ['kbd', 'kbd'],
  ['hr', 'separator'],
])

const HIDDEN = 'hidden'
const PICTURE_PROP = 'media'

function givenAsMedia(node: Node): boolean {
  for (let parent = child(node, 'parent'); parent; parent = child(parent, 'parent')) {
    if (parent.type === 'JSXAttribute') return child(parent, 'name')?.name === PICTURE_PROP
  }
  return false
}

export const noRebuiltElements: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Use the Tessera element instead of building a second one from a native tag.' },
    schema: [{ type: 'object', properties: { allow: { type: 'array', items: { enum: [...ELEMENTS.keys()] }, uniqueItems: true } }, additionalProperties: false }],
    messages: {
      element: '<{{tag}}> has its Tessera element. Use @mattymroz/tessera/{{path}}, so it looks and behaves like all the others.',
    },
  },
  create(context) {
    const options = context.options[0] as { readonly allow?: readonly string[] } | undefined
    const allowed = new Set(options?.allow)
    const isHiddenInput = (opening: Node): boolean => {
      const type = children(opening, 'attributes').find((attribute) => child(attribute, 'name')?.name === 'type')
      return texts(child(type, 'value'), context.sourceCode).includes(HIDDEN)
    }
    return {
      JSXOpeningElement(raw: unknown) {
        const node = raw as Node
        const tag = child(node, 'name')?.name
        if (typeof tag !== 'string' || allowed.has(tag)) return
        const path = ELEMENTS.get(tag)
        if (path === undefined || (tag === 'input' && isHiddenInput(node)) || (tag === 'img' && givenAsMedia(node))) return
        context.report({ node, messageId: 'element', data: { tag, path } })
      },
    }
  },
}
