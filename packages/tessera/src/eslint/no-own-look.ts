import type { Rule } from 'eslint'
import { elementOf, isIcon, readImports } from './imports.ts'
import { childOf, read, valueOf } from './nodes.ts'

const STYLE = /^(?:class|classNames?|style|\w+ClassNames?)$/
const PAINT = /^(?:color|fill|stroke|strokeWidth|absoluteStrokeWidth)$/
const MEASURE = /^(?:size|width|height)$/
const NUMBER = /^-?\d/

const SPREAD_STYLE = 'JSXSpreadAttribute ObjectExpression > Property[key.name="style"]'
const CREATED_STYLE = 'CallExpression[callee.property.name=/^(createElement|cloneElement)$/] > ObjectExpression > Property[key.name="style"]'

export const noOwnLook: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Leave classes, styles, colors and sizes to Tessera.' },
    schema: [],
    messages: {
      style: '"{{name}}" gives the app a look of its own. The look comes from the variant and the tone of an element, the layout and the space from Group.',
      paint: '"{{name}}" paints over Tessera. Colors come from the variant, the tone and the accent.',
      measure: '"{{name}}" measures over Tessera. Sizes have names (sm, md, lg, xl) and come from the theme, Group or a surface.',
    },
  },
  create(context) {
    const imports = readImports(context.sourceCode.ast)

    const reportKey = (node: Rule.Node): void => context.report({ node, messageId: 'style', data: { name: String(read(node, 'key', 'name')) } })

    return {
      JSXAttribute(node: Rule.Node) {
        const name = String(read(node, 'name', 'name'))
        if (STYLE.test(name)) context.report({ node, messageId: 'style', data: { name } })
        const opening = childOf(node, 'parent')
        if (elementOf(imports, opening) === undefined && !isIcon(imports, opening)) return
        if (PAINT.test(name)) context.report({ node, messageId: 'paint', data: { name } })
        if (MEASURE.test(name) && NUMBER.test(String(valueOf(node)))) context.report({ node, messageId: 'measure', data: { name } })
      },
      'ObjectExpression > Property[key.name="className"]': reportKey,
      [SPREAD_STYLE]: reportKey,
      [CREATED_STYLE]: reportKey,
    }
  },
}
