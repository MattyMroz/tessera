import type { ReactNode } from 'react'
import type { Language, WordKind } from '../../behavior/syntax/languages'
import { splitCode } from '../../behavior/syntax/split-code'

const PARTS = {
  keyword: { 'data-part': 'keyword' },
  string: { 'data-part': 'string' },
  constant: { 'data-part': 'constant' },
  function: { 'data-part': 'function' },
  comment: { 'data-part': 'comment' },
} as const satisfies Readonly<Record<WordKind, object>>

export function colorWords(code: string, language: Language): readonly ReactNode[] {
  return splitCode(code, language).map(({ text, kind }, index) =>
    kind ? (
      <span key={index} {...PARTS[kind]}>
        {text}
      </span>
    ) : (
      text
    ),
  )
}
