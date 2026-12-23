'use client'

import type { ElementType, ReactNode } from 'react'
import { flag, isFilled, writeAxes, type PolymorphicProps } from '../cell/native'
import { ring } from '../ring/ring'

export { colorWords } from './code-words'

export const TYPED = { 'data-slot': 'input' } as const

export const TEXT_KINDS = ['label', 'body', 'caption', 'group', 'code', 'title', 'lead', 'heading', 'display', 'hero'] as const

type TextOwn = {
  readonly kind?: (typeof TEXT_KINDS)[number] | undefined
  readonly quiet?: boolean | undefined
  readonly tone?: 'danger' | undefined
  readonly lines?: number | undefined
  readonly numeric?: boolean | undefined
  readonly link?: boolean | undefined
  readonly spoken?: boolean | undefined
  readonly drag?: boolean | undefined
  readonly language?: string | undefined
  readonly input?: ReactNode
  readonly children?: ReactNode
}

export type TextProps<Tag extends ElementType = 'span'> = PolymorphicProps<Tag, TextOwn>

export function Text<Tag extends ElementType = 'span'>(props: TextProps<Tag>) {
  const { as, kind, quiet, tone, lines, numeric, link, spoken, drag, language, input, children, ...rest } = props
  const Root: ElementType = as ?? 'span'
  const isTyped = isFilled(input)
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { lines })}
      data-block="text"
      data-kind={kind}
      data-quiet={flag(quiet)}
      data-tone={tone}
      data-lines={lines}
      data-numeric={flag(numeric)}
      data-link={flag(link)}
      data-spoken={flag(spoken)}
      data-drag={flag(drag)}
      data-language={language}
      data-typed={flag(isTyped)}
      data-paragraph={flag(Root === 'p')}
    >
      {input}
      {children}
      {isTyped && <span data-part="plate" {...ring('edge')} />}
    </Root>
  )
}
