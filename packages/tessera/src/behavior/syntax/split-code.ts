import { LANGUAGES, type Language, type WordKind } from './languages'

export type CodeWord = { readonly text: string; readonly kind?: WordKind | undefined }

type Holes = { readonly kind: WordKind | undefined; readonly hole: RegExp; readonly language: Language }

export function splitCode(code: string, language: Language): readonly CodeWord[] {
  const rules = LANGUAGES[language]
  const anyRule = new RegExp(rules.map(([, find]) => `(${find.source})`).join('|'), 'gm')
  const words: CodeWord[] = []
  let end = 0
  for (const match of code.matchAll(anyRule)) {
    const [text, ...found] = match
    const [kind, , hole] = rules[found.findIndex((part) => part !== undefined)] ?? []
    if (match.index > end) words.push({ text: code.slice(end, match.index) })
    words.push(...(hole ? splitAtHoles(text, { kind, hole, language }) : [{ text, kind }]))
    end = match.index + text.length
  }
  if (end < code.length) words.push({ text: code.slice(end) })
  return words
}

function splitAtHoles(text: string, { kind, hole, language }: Holes): readonly CodeWord[] {
  const words: CodeWord[] = []
  let end = 0
  for (const { index, 0: found } of text.matchAll(hole)) {
    words.push({ text: text.slice(end, index), kind }, ...splitCode(found, language))
    end = index + found.length
  }
  return [...words, { text: text.slice(end), kind }].filter((word) => word.text !== '')
}
