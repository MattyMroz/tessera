import type { ReactNode } from 'react'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import type { SIZES } from '../../blocks/group/group'
import { Mark, type MarkProps } from '../../blocks/mark/mark'

type IconOwn = {
  readonly tone?: MarkProps['tone']
  readonly size?: (typeof SIZES)[number] | undefined
  readonly label?: string | undefined
  readonly children: ReactNode
}

export type IconProps = NativeProps<'span', IconOwn>

export function Icon({ tone, size, label, children, ...rest }: IconProps) {
  const voice = label === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label }
  return (
    <Mark {...voice} {...rest} {...BARE} look="icon" tone={tone} data-size={size}>
      {children}
    </Mark>
  )
}
