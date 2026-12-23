'use client'

import X from 'lucide-react/icons/x'
import type { ReactNode } from 'react'
import { Box } from '../../blocks/box/box'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Button } from '../button/button'

type TagOwn = {
  readonly icon?: ReactNode
  readonly removeLabel: string
  readonly onRemove: () => void
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type TagProps = NativeProps<'span', TagOwn>

export function Tag({ icon, removeLabel, onRemove, disabled, children, ...rest }: TagProps) {
  return (
    <Box
      {...rest}
      {...BARE}
      look="soft"
      height="inner"
      hug
      icon={icon}
      aria-disabled={disabled}
      cellsEnd={<Button variant="ghost" icon={<X />} label={removeLabel} onClick={onRemove} disabled={disabled} />}
    >
      {children}
    </Box>
  )
}
