import type { Rule } from 'eslint'
import { attributeOf, read, tagOf } from './nodes.ts'

const STYLE_FILE = /\.(?:css|scss|sass|less|styl|pcss)(?:[?#].*)?$/i
const FROM_A_PACKAGE = /^(?:@[a-z\d][\w.-]*\/)?[a-z\d][\w.-]*(?:\/|$)/i
const STYLE_LIBRARY = /^(?:tailwind|styled-components|@emotion\/|@vanilla-extract\/|@stitches\/|@linaria\/|class-variance-authority|goober)/
const FROM_THE_WEB = /^(?:https?:)?\/\//i
const REQUIRED = 'CallExpression[callee.name="require"]'

export const noOwnCss: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Load the styles of Tessera and none of your own.' },
    schema: [],
    messages: {
      file: 'An app has no style file of its own. Import @mattymroz/tessera/tessera.css and compose elements.',
      library: '"{{name}}" writes styles. Compose Tessera elements instead.',
      tag: '<{{tag}}> brings styles of your own. Import @mattymroz/tessera/tessera.css and compose elements.',
    },
  },
  create(context) {
    const check = (node: Rule.Node, specifier: unknown): void => {
      if (typeof specifier !== 'string') return
      if (STYLE_LIBRARY.test(specifier)) context.report({ node, messageId: 'library', data: { name: specifier } })
      else if (STYLE_FILE.test(specifier) && !FROM_A_PACKAGE.test(specifier)) context.report({ node, messageId: 'file' })
    }
    const checkSource = (node: Rule.Node): void => check(node, read(node, 'source', 'value'))

    return {
      ImportDeclaration: checkSource,
      ExportNamedDeclaration: checkSource,
      ExportAllDeclaration: checkSource,
      ImportExpression: checkSource,
      [REQUIRED]: (node: Rule.Node) => check(node, read(node, 'arguments', '0', 'value')),
      JSXOpeningElement(node: Rule.Node) {
        const tag = tagOf(node)
        const isSheet = tag === 'link' && /\bstylesheet\b/i.test(String(attributeOf(node, 'rel')))
        if (tag === 'style' || (isSheet && !FROM_THE_WEB.test(String(attributeOf(node, 'href'))))) context.report({ node, messageId: 'tag', data: { tag } })
      },
    }
  },
}
