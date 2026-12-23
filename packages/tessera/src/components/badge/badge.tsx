'use client'

import type { ReactNode } from 'react'
import { Box } from '../../blocks/box/box'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Mark, type MarkProps } from '../../blocks/mark/mark'

type BadgeOwn = {
  readonly tone?: MarkProps['tone']
  readonly icon?: ReactNode
  readonly children: ReactNode
}

export type BadgeProps = NativeProps<'span', BadgeOwn>

export function Badge({ tone, icon, children, ...rest }: BadgeProps) {
  const isDanger = tone === 'danger'
  const sign = isFilled(icon) ? (
    <Mark look="icon" tone={tone}>
      {icon}
    </Mark>
  ) : (
    tone && <Mark look="dot" height="dot" tone={tone} />
  )
  return (
    <Box {...rest} {...BARE} look="soft" height="line" shape="label" hug tone={isDanger ? tone : undefined} icon={sign}>
      {children}
    </Box>
  )
}
