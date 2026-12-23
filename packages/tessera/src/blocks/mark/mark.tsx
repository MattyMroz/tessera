'use client'

import type { ReactNode } from 'react'
import { flag, writeAxes, type NativeProps } from '../cell/native'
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
  readonly share?: number | undefined
  readonly paint?: string | undefined
  readonly children?: ReactNode
}

export type MarkProps = NativeProps<'span', MarkOwn>

export function Mark({ look, frame, height, quiet, tone, share, paint, children, ...rest }: MarkProps) {
  const sign = <Sign look={look}>{children}</Sign>
  const isPainted = paint !== undefined
  const size = height ?? 'icon'
  const written = {
    height: size === 'icon' ? undefined : `var(--ts-size-${size})`,
    tone: tone && `var(--ts-color-${tone})`,
    share,
    paint,
    accent: paint,
  }
  return (
    <span
      {...rest}
      {...writeAxes(rest, written)}
      data-block="mark"
      data-look={look}
      data-frame={frame}
      data-height={size}
      data-quiet={flag(quiet)}
      data-tone={tone}
      data-share={flag(share !== undefined)}
      data-paint={flag(isPainted)}
      data-accent={isPainted ? 'custom' : undefined}
    >
      {share !== undefined && <Shared>{sign}</Shared>}
      {share === undefined && frame === undefined && sign}
      {frame !== undefined && (
        <span data-part="frame">
          {!isPainted && <span data-part="fill" />}
          {frame === 'capsule' ? <Thumb isOn={rest['aria-checked'] === true} /> : <span data-part="sign">{sign}</span>}
        </span>
      )}
    </span>
  )
}

function Shared({ children }: { readonly children: ReactNode }) {
  return (
    <>
      <span data-part="empty">{children}</span>
      <span data-part="full">{children}</span>
    </>
  )
}
