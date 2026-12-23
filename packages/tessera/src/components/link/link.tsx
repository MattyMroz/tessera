'use client'

import type { ReactNode } from 'react'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { ring } from '../../blocks/ring/ring'
import { Text } from '../../blocks/text/text'

type LinkOwn = {
  readonly href: string
  readonly quiet?: boolean | undefined
  readonly children: ReactNode
}

export type LinkProps = NativeProps<'a', LinkOwn>

export function Link({ quiet, children, ...rest }: LinkProps) {
  return (
    <Text {...ring('around')} {...rest} {...BARE} as="a" link quiet={quiet}>
      {children}
    </Text>
  )
}
