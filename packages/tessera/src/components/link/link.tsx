'use client'

import type { ReactNode } from 'react'
import { useLinkTag } from '../../behavior/link-scope'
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
  const tag = useLinkTag()
  return (
    <Text {...ring('around')} {...rest} {...BARE} as={tag} link quiet={quiet}>
      {children}
    </Text>
  )
}
