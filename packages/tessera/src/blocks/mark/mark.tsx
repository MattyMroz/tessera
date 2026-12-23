import LoaderCircle from 'lucide-react/icons/loader-circle'
import type { ReactNode } from 'react'
import type { NativeProps } from '../cell/native'

export const MARK_LOOKS = ['icon', 'spinner'] as const
export const MARK_HEIGHTS = ['dot', 'icon', 'inner', 'cell'] as const
export const MARK_TONES = ['danger', 'success', 'warning', 'info'] as const

type MarkOwn = {
  readonly look: (typeof MARK_LOOKS)[number]
  readonly height?: (typeof MARK_HEIGHTS)[number] | undefined
  readonly tone?: (typeof MARK_TONES)[number] | undefined
  readonly children?: ReactNode
}

export type MarkProps = NativeProps<'span', MarkOwn>

export function Mark({ look, height, tone, children, ...rest }: MarkProps) {
  return (
    <span {...rest} data-block="mark" data-look={look} data-height={height ?? 'icon'} data-tone={tone}>
      {look === 'spinner' ? <LoaderCircle /> : children}
    </span>
  )
}
