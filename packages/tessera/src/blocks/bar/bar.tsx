'use client'

import type { ReactNode } from 'react'
import type { AXES } from '../cell/axes'
import { flag, isFilled, writeAxes, type NativeProps } from '../cell/native'

export const BAR_LOOKS = ['rail', 'well'] as const
export const BAR_SHAPES = ['line', 'ring', 'link'] as const
export const BAR_HEIGHTS = ['cell', 'header'] as const
export const RAIL_PARTS = 10
export const SERIES = ['var(--ts-color-series-1)', 'var(--ts-color-series-2)', 'var(--ts-color-series-3)'] as const
export const REST_OF_SERIES = 'var(--ts-state-3)'

type BarOwn = {
  readonly look: (typeof BAR_LOOKS)[number]
  readonly shape?: (typeof BAR_SHAPES)[number] | undefined
  readonly height?: (typeof BAR_HEIGHTS)[number] | undefined
  readonly axis?: (typeof AXES)[number] | undefined
  readonly below?: 'medium' | undefined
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

export function Bar(props: BarProps) {
  const { look, shape, height, axis, below, from, to, parts, dots, unknown, value, grip, gripStart, ...rest } = props
  const isRing = shape === 'ring'
  return (
    <div
      {...rest}
      {...writeAxes(rest, { from, to, parts: typeof parts === 'number' ? parts : undefined })}
      data-block="bar"
      data-look={look}
      data-shape={shape ?? 'line'}
      data-height={height ?? 'cell'}
      data-axis={axis}
      data-below={below}
      data-dots={flag(dots !== undefined)}
      data-unknown={flag(unknown)}
    >
      {isFilled(value) && <span data-slot="value">{value}</span>}
      {dots && <Dots at={dots} />}
      {look === 'well' && <Tile grip={grip} gripStart={gripStart} />}
      {look === 'rail' && !isRing && (typeof parts === 'object' ? <Shares of={parts} /> : <Windows count={parts ?? 1} />)}
      {isRing && <Halves />}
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
        <span key={place} data-part="share" hidden={share <= 0} {...writeAxes({}, { parts: share })} />
      ))}
      <span data-part="rest" hidden={left <= 0} {...writeAxes({}, { parts: left })} />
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
