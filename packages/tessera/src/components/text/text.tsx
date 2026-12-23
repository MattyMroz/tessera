'use client'

import type { ElementType } from 'react'
import { BARE, type PolymorphicProps } from '../../blocks/cell/native'
import { Text as TextBlock, type TextProps as TextBlockProps } from '../../blocks/text/text'

export const TEXT_ROLES = ['body', 'label', 'caption', 'lead', 'code'] as const

type TextOwn = Pick<TextBlockProps, 'quiet' | 'tone' | 'lines' | 'numeric' | 'spoken' | 'children'> & {
  readonly kind?: (typeof TEXT_ROLES)[number] | undefined
}

export type TextProps<Tag extends ElementType = 'p'> = PolymorphicProps<Tag, TextOwn>

export function Text<Tag extends ElementType = 'p'>({ as, ...props }: TextProps<Tag>) {
  const tag: ElementType = as ?? 'p'
  return <TextBlock {...props} {...BARE} as={tag} />
}
