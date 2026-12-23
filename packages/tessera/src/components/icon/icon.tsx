'use client'

import type { ReactNode } from 'react'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import type { SIZES } from '../../blocks/group/group'
import { Mark, type MarkProps } from '../../blocks/mark/mark'

type Voice =
  | { readonly tone?: MarkProps['tone']; readonly quiet?: undefined }
  | { readonly tone?: undefined; readonly quiet: boolean }

type IconOwn = Voice & {
  readonly size?: (typeof SIZES)[number] | undefined
  readonly label?: string | undefined
  readonly children: ReactNode
}

export type IconProps = NativeProps<'span', IconOwn>

export function Icon({ tone, quiet, size, label, children, ...rest }: IconProps) {
  const role = label === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label }
  return (
    <Mark {...role} {...rest} {...BARE} look="icon" tone={tone} quiet={quiet} data-size={size}>
      {children}
    </Mark>
  )
}
