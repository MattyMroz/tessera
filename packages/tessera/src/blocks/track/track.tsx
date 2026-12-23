'use client'

import type { ElementType, ReactNode } from 'react'
import type { AXES } from '../cell/axes'
import { flag, writeAxes, type PolymorphicProps } from '../cell/native'
import { fade } from '../view/fade'

export const TRACK_LOOKS = ['well', 'float', 'none'] as const
export const TRACK_SHARES = ['equal', 'content'] as const

type TrackOwn = {
  readonly look: (typeof TRACK_LOOKS)[number]
  readonly share?: (typeof TRACK_SHARES)[number] | undefined
  readonly axis?: (typeof AXES)[number] | undefined
  readonly columns?: number | undefined
  readonly joint?: boolean | undefined
  readonly wrap?: boolean | undefined
  readonly hug?: boolean | undefined
  readonly more?: ReactNode
  readonly children?: ReactNode
}

export type TrackProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, TrackOwn>

const PLACES = {
  well: { 'data-place': 'in', 'data-ground': 'fill' },
  float: { 'data-place': 'in', 'data-ground': 'popup' },
  none: {},
} as const

export function Track<Tag extends ElementType = 'div'>(props: TrackProps<Tag>) {
  const { as, look, share, axis, columns, joint, wrap, hug, more, children, ...rest } = props
  const Root: ElementType = as ?? 'div'
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { columns })}
      data-block="track"
      data-look={look}
      data-share={share ?? 'equal'}
      data-axis={axis ?? 'row'}
      data-columns={flag(columns !== undefined)}
      data-joint={flag(joint)}
      data-wrap={flag(wrap)}
      data-hug={flag(hug)}
    >
      <div data-part="tiles" {...PLACES[look]} {...fade('x')}>
        {children}
      </div>
      {more}
    </Root>
  )
}
