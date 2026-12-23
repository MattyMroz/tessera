'use client'

import type { ReactNode } from 'react'
import { flag, type NativeProps } from '../cell/native'
import { Sign, Thumb, type MarkLook } from './sign'

export const MARK_FRAMES = ['square', 'circle', 'capsule'] as const
export const MARK_HEIGHTS = ['dot', 'icon', 'inner', 'cell'] as const
export const MARK_TONES = ['danger', 'success', 'warning', 'info'] as const

type MarkOwn = {
  readonly look: MarkLook
  readonly frame?: (typeof MARK_FRAMES)[number] | undefined
  readonly height?: (typeof MARK_HEIGHTS)[number] | undefined
  readonly quiet?: boolean | undefined
  readonly tone?: (typeof MARK_TONES)[number] | undefined
  readonly children?: ReactNode
}

export type MarkProps = NativeProps<'span', MarkOwn>

export function Mark({ look, frame, height, quiet, tone, children, ...rest }: MarkProps) {
  const sign = <Sign look={look}>{children}</Sign>
  return (
    <span {...rest} data-block="mark" data-look={look} data-frame={frame} data-height={height ?? 'icon'} data-quiet={flag(quiet)} data-tone={tone}>
      {frame === undefined ? (
        sign
      ) : (
        <span data-part="frame">
          <span data-part="fill" />
          {frame === 'capsule' ? <Thumb isOn={rest['aria-checked'] === true} /> : <span data-part="sign">{sign}</span>}
        </span>
      )}
    </span>
  )
}
