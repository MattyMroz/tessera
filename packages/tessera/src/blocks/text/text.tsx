'use client'

import type { ElementType, ReactNode } from 'react'
import { flag, writeAxes, type PolymorphicProps } from '../cell/native'

export const TEXT_KINDS = ['label', 'body', 'caption', 'group', 'code', 'title', 'lead', 'heading', 'display', 'hero'] as const

type TextOwn = {
  readonly kind?: (typeof TEXT_KINDS)[number] | undefined
  readonly quiet?: boolean | undefined
  readonly tone?: 'danger' | undefined
  readonly lines?: number | undefined
  readonly numeric?: boolean | undefined
  readonly link?: boolean | undefined
  readonly spoken?: boolean | undefined
  readonly children?: ReactNode
}

export type TextProps<Tag extends ElementType = 'span'> = PolymorphicProps<Tag, TextOwn>

export function Text<Tag extends ElementType = 'span'>({ as, kind, quiet, tone, lines, numeric, link, spoken, children, ...rest }: TextProps<Tag>) {
  const Root: ElementType = as ?? 'span'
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
    >
      {children}
    </Root>
  )
}
