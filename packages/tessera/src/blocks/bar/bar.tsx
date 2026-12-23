'use client'

import type { ReactNode } from 'react'
import { fillOfPart } from '../../behavior/range'
import { flag, isFilled, writeAxes, type NativeProps } from '../cell/native'

export const BAR_LOOKS = ['rail', 'well'] as const

type BarOwn = {
  readonly look: (typeof BAR_LOOKS)[number]
  readonly from?: number | undefined
  readonly to?: number | undefined
  readonly parts?: number | readonly number[] | undefined
  readonly dots?: readonly number[] | undefined
  readonly unknown?: boolean | undefined
  readonly grip?: ReactNode
  readonly gripStart?: ReactNode
  readonly children?: undefined
}

export type BarProps = NativeProps<'div', BarOwn>

type TileProps = Pick<BarOwn, 'grip' | 'gripStart'>

export function Bar({ look, from, to, parts, dots, unknown, grip, gripStart, ...rest }: BarProps) {
  return (
    <div
      {...rest}
      {...writeAxes(rest, { from, to })}
      data-block="bar"
      data-look={look}
      data-dots={flag(dots !== undefined)}
      data-unknown={flag(unknown)}
    >
      {dots && <Dots at={dots} />}
      {look === 'well' && <Tile grip={grip} gripStart={gripStart} />}
      {look === 'rail' && (typeof parts === 'object' ? <Shares of={parts} /> : <Rail to={to ?? 0} parts={parts ?? 1} />)}
    </div>
  )
}

function Rail({ to, parts }: { readonly to: number; readonly parts: number }) {
  return Array.from({ length: parts }, (_, part) => (
    <span key={part} data-part="window" {...writeAxes({}, { to: fillOfPart(to, part, parts) })}>
      <span data-part="fill" />
    </span>
  ))
}

function Shares({ of }: { readonly of: readonly number[] }) {
  const left = of.reduce((rest, share) => rest - share, 1)
  return [...of.map((share) => ({ share, to: 1 })), { share: Math.max(0, left), to: 0 }].map(({ share, to }, part) => (
    <span key={part} data-part="share" {...writeAxes({}, { parts: share, to })}>
      <span data-part="fill" />
    </span>
  ))
}

function Tile({ grip, gripStart }: TileProps) {
  return (
    <span data-part="window" data-place="in" data-ground="fill">
      <span data-part="frame">
        {isFilled(gripStart) && (
          <span data-slot="gripStart">
            {gripStart}
            <span data-part="line" />
          </span>
        )}
        <span data-part="tile">
          <span data-slot="grip">
            {grip}
            <span data-part="line" />
          </span>
        </span>
      </span>
    </span>
  )
}

function Dots({ at }: { readonly at: readonly number[] }) {
  return (
    <span data-part="dots" data-place="in">
      {at.map((from) => (
        <span key={from} data-part="dot" {...writeAxes({}, { from })} />
      ))}
    </span>
  )
}
