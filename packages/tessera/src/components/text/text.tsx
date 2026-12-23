'use client'

import type { ElementType, ReactNode } from 'react'
import { BARE, type PolymorphicProps } from '../../blocks/cell/native'
import { Text as TextBlock } from '../../blocks/text/text'

export const TEXT_ROLES = ['body', 'label', 'caption', 'lead', 'code'] as const

type TextOwn = {
  readonly kind?: (typeof TEXT_ROLES)[number] | undefined
  readonly quiet?: boolean | undefined
  readonly tone?: 'danger' | undefined
  readonly lines?: number | undefined
  readonly numeric?: boolean | undefined
  readonly spoken?: boolean | undefined
  readonly children?: ReactNode
}

export type TextProps<Tag extends ElementType = 'p'> = PolymorphicProps<Tag, TextOwn>

export function Text<Tag extends ElementType = 'p'>({ as, ...props }: TextProps<Tag>) {
  const tag: ElementType = as ?? 'p'
  return <TextBlock {...props} {...BARE} as={tag} />
}
