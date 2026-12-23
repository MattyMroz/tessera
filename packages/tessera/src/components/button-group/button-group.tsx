'use client'

import type { ReactNode } from 'react'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Pill } from '../../blocks/pill/pill'
import { Track } from '../../blocks/track/track'

type ButtonGroupOwn = {
  readonly label: string
  readonly children: ReactNode
}

export type ButtonGroupProps = NativeProps<'div', ButtonGroupOwn>

export function ButtonGroup({ label, children, ...rest }: ButtonGroupProps) {
  return (
    <Track {...rest} {...BARE} look="none" share="content" joint role="group" aria-label={label}>
      <Pill look="hover" />
      {children}
    </Track>
  )
}
