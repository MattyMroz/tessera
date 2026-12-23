'use client'

import type { ReactNode } from 'react'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Text } from '../../blocks/text/text'

export const HEADING_LEVELS = [1, 2, 3, 4, 5, 6] as const
export const HEADING_ROLES = ['title', 'heading', 'display', 'hero'] as const

type HeadingOwn = {
  readonly level: (typeof HEADING_LEVELS)[number]
  readonly kind?: (typeof HEADING_ROLES)[number] | undefined
  readonly children: ReactNode
}

export type HeadingProps = NativeProps<'h2', HeadingOwn>

export function Heading({ level, kind, children, ...rest }: HeadingProps) {
  const natural = level === 1 ? 'display' : level === 2 ? 'heading' : 'title'
  return (
    <Text {...rest} {...BARE} as={`h${level}`} kind={kind ?? natural}>
      {children}
    </Text>
  )
}
