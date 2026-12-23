import {
  isBinaryExpression,
  isConditionalExpression,
  isJsxAttribute,
  isJsxElement,
  isJsxExpression,
  isJsxFragment,
  isJsxText,
  isParenthesizedExpression,
  isStringLiteralLikeNode,
  isTemplateExpression,
  SyntaxKind,
  type Node,
} from 'typescript7/ast'
import { API } from 'typescript7/sync'
import { lineAt, type Source } from './sources'

const APPEARANCE = /\bclassName\b/g
const FOR_PEOPLE = /^(?:aria-(?:label|description|roledescription|valuetext|placeholder)|alt|title|placeholder|label|description|hint|error|empty|\w+Label)$/
const EITHER_SIDE: ReadonlySet<SyntaxKind> = new Set([SyntaxKind.BarBarToken, SyntaxKind.QuestionQuestionToken, SyntaxKind.PlusToken])

export function findClassNames({ path, text }: Source): string[] {
  return [...text.matchAll(APPEARANCE)].map(({ index }) => `${path}:${lineAt(text, index)}: className`)
}

export function findBuiltInWords(sources: readonly Source[]): string[] {
  using api = new API({ cwd: import.meta.dirname })
  return sources.flatMap(({ path, text }) => {
    using parsed = api.createSourceFile(path, text)
    return findWords(parsed.sourceFile).map((node) => {
      const start = node.pos + text.slice(node.pos).search(/\S/)
      return `${path}:${lineAt(text, start)}: ${text.slice(start, node.end).trim()}`
    })
  })
}

function findWords(node: Node): Node[] {
  const found = isJsxElement(node) || isJsxFragment(node) ? node.children.flatMap(wordsOfChild) : isJsxAttribute(node) && FOR_PEOPLE.test(node.name.getText()) ? wordsOfChild(node.initializer) : []
  node.forEachChild((child) => {
    found.push(...findWords(child))
  })
  return found
}

function wordsOfChild(node: Node | undefined): Node[] {
  if (!node) return []
  if (isJsxText(node)) return node.text.trim() === '' ? [] : [node]
  return wordsIn(isJsxExpression(node) ? node.expression : node)
}

function wordsIn(node: Node | undefined): Node[] {
  if (!node) return []
  if (isStringLiteralLikeNode(node)) return node.text.trim() === '' ? [] : [node]
  if (isTemplateExpression(node)) return [node.head, ...node.templateSpans.map(({ literal }) => literal)].some(({ text }) => text.trim() !== '') ? [node] : []
  if (isParenthesizedExpression(node)) return wordsIn(node.expression)
  if (isConditionalExpression(node)) return [...wordsIn(node.whenTrue), ...wordsIn(node.whenFalse)]
  if (!isBinaryExpression(node)) return []
  if (node.operatorToken.kind === SyntaxKind.AmpersandAmpersandToken) return wordsIn(node.right)
  return EITHER_SIDE.has(node.operatorToken.kind) ? [...wordsIn(node.left), ...wordsIn(node.right)] : []
}
