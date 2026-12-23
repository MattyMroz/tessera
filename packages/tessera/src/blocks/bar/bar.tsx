'use client'

import type { ReactNode } from 'react'

import { flag, isFilled, writeAxes, type NativeProps } from '../cell/native'

export const BAR_LOOKS = ['rail', 'well'] as const
export const BAR_SHAPES = ['line', 'ring'] as const
export const BAR_HEIGHTS = ['cell', 'header'] as const

type BarOwn = {
  readonly look: (typeof BAR_LOOKS)[number]
  readonly shape?: (typeof BAR_SHAPES)[number] | undefined
  readonly height?: (typeof BAR_HEIGHTS)[number] | undefined
  readonly from?: number | undefined
  readonly to?: number | undefined
  readonly parts?: number | readonly number[] | undefined
  readonly dots?: readonly number[] | undefined
  readonly unknown?: boolean | undefined
  readonly value?: ReactNode
  readonly grip?: ReactNode
  readonly gripStart?: ReactNode
  readonly children?: undefined
}

export type BarProps = NativeProps<'div', BarOwn>

type TileProps = Pick<BarOwn, 'grip' | 'gripStart'>

export function Bar({ look, shape, height, from, to, parts, dots, unknown, value, grip, gripStart, ...rest }: BarProps) {
  const isRing = shape === 'ring'
  return (
    <div
      {...rest}
      {...writeAxes(rest, { from, to, parts: typeof parts === 'number' ? parts : undefined })}
      data-block="bar"
      data-look={look}
      data-shape={shape ?? 'line'}
      data-height={height ?? 'cell'}
      data-dots={flag(dots !== undefined)}
      data-unknown={flag(unknown)}
    >
      {dots && <Dots at={dots} />}
      {look === 'well' && <Tile grip={grip} gripStart={gripStart} />}
      {look === 'rail' && !isRing && (typeof parts === 'object' ? <Shares of={parts} /> : <Windows count={parts ?? 1} />)}
      {isRing && <Halves />}
      {isFilled(value) && <span data-slot="value">{value}</span>}
    </div>
  )
}

function Halves() {
  return (
    <>
      <span data-part="half" />
      <span data-part="end" />
      <span data-part="turn">
        <span data-part="half" />
        <span data-part="end" />
      </span>
    </>
  )
}

function Windows({ count }: { readonly count: number }) {
  return Array.from({ length: count }, (_, from) => (
    <span key={from} data-part="window" {...writeAxes({}, { from })}>
      <span data-part="fill" />
    </span>
  ))
}

function Shares({ of }: { readonly of: readonly number[] }) {
  const left = of.reduce((rest, share) => rest - share, 1)
  return (
    <>
      {of.map((share, place) => (
        <span key={place} data-part="share" {...writeAxes({}, { parts: share })} />
      ))}
      <span data-part="rest" {...writeAxes({}, { parts: Math.max(0, left) })} />
    </>
  )
}

function Tile({ grip, gripStart }: TileProps) {
  return (
    <span data-part="window" data-place="in" data-ground="fill">
      <span data-part="frame">
        {isFilled(gripStart) && (
          <span data-slot="gripStart" data-ground="tile">
            {gripStart}
            <span data-part="line" />
          </span>
        )}
        <span data-part="tile">
          <span data-slot="grip" data-ground="tile">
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
