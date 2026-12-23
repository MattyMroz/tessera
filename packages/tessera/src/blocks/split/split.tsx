'use client'

import type { ReactNode } from 'react'
import type { AXES } from '../cell/axes'
import { flag, isFilled, writeAxes, type NativeProps } from '../cell/native'
import type { SURFACE_WIDTHS } from '../surface/surface'
import { Text } from '../text/text'
import { wrapWords } from '../text/words'

export const SPLIT_LOOKS = ['line', 'none'] as const
export const PANE_SIDES = ['start', 'end'] as const

type Direction = {
  readonly axis?: (typeof AXES)[number] | undefined
  readonly look?: (typeof SPLIT_LOOKS)[number] | undefined
}

type SplitOwn = Direction & {
  readonly drag?: boolean | undefined
  readonly label?: ReactNode
  readonly grip?: ReactNode
  readonly children?: undefined
}

type PanesOwn = Direction & {
  readonly share: number
  readonly closed?: (typeof PANE_SIDES)[number] | undefined
  readonly children: ReactNode
}

type PaneOwn = {
  readonly least?: (typeof SURFACE_WIDTHS)[number] | undefined
  readonly children?: ReactNode
}

export type SplitProps = NativeProps<'div', SplitOwn>

export type PanesProps = NativeProps<'div', PanesOwn>

export type PaneProps = NativeProps<'div', PaneOwn>

export function Split({ axis, look, drag, label, grip, ...rest }: SplitProps) {
  return (
    <div
      {...rest}
      data-block="split"
      data-axis={axis ?? 'row'}
      data-look={look ?? 'line'}
      data-drag={flag(drag)}
      data-labelled={flag(isFilled(label))}
    >
      {isFilled(label) && (
        <span data-slot="label">
          <Text kind="caption" quiet>
            {label}
          </Text>
        </span>
      )}
      {drag && (
        <span data-slot="grip">
          {grip}
          <span data-part="line" />
        </span>
      )}
    </div>
  )
}

export function Panes({ axis, look, share, closed, children, ...rest }: PanesProps) {
  return (
    <div {...rest} {...writeAxes(rest, { share })} data-part="panes" data-axis={axis ?? 'row'} data-look={look ?? 'line'} data-closed={closed}>
      {children}
    </div>
  )
}

export function Pane({ least, children, ...rest }: PaneProps) {
  return (
    <div {...rest} {...writeAxes(rest, { least: `var(--ts-layout-${least ?? 'tile'})` })} data-part="pane">
      {wrapWords(children)}
    </div>
  )
}
