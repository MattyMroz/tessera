'use client'

import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { writeAccent, type Accent } from '../../theme/accent'
import type { SIZES } from '../../theme/choices'
import { PlaceScope } from '../../theme/place'
import type { AXES } from '../cell/axes'
import { flag, writeAxes, type PolymorphicProps } from '../cell/native'
import { writeColumns, type Columns } from './columns'

export const GROUP_GAPS = ['seam', 'inset', 'gap', 'near', 'stack', 'section', 'pad'] as const
export const GROUP_ALIGNS = ['start', 'center', 'end', 'stretch'] as const
export const THRESHOLDS = ['side', 'medium', 'wide'] as const

type GroupOwn = Pick<HTMLAttributes<HTMLElement>, 'dir'> & {
  readonly axis?: (typeof AXES)[number] | undefined
  readonly gap?: (typeof GROUP_GAPS)[number] | undefined
  readonly columns?: Columns | undefined
  readonly span?: number | undefined
  readonly align?: (typeof GROUP_ALIGNS)[number] | undefined
  readonly spread?: boolean | undefined
  readonly below?: (typeof THRESHOLDS)[number] | undefined
  readonly size?: (typeof SIZES)[number] | undefined
  readonly accent?: Accent | undefined
  readonly children?: ReactNode
}

export type GroupProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, GroupOwn>

export function Group<Tag extends ElementType = 'div'>(props: GroupProps<Tag>) {
  const { as, axis, gap, columns, span, align, spread, below, size, accent, dir, children, ...rest } = props
  const Root: ElementType = as ?? 'div'
  const direction = axis ?? 'row'
  const { name, own } = writeAccent(accent)
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { columns: columns && writeColumns(columns), span, accent: own })}
      dir={dir}
      data-block="group"
      data-axis={direction}
      data-gap={gap ?? (direction === 'row' ? 'near' : 'stack')}
      data-columns={flag(columns !== undefined)}
      data-span={flag(span !== undefined)}
      data-align={align}
      data-spread={flag(spread)}
      data-below={below}
      data-size={size}
      data-accent={name}
    >
      <PlaceScope size={size} accent={accent} dir={dir}>
        {children}
      </PlaceScope>
    </Root>
  )
}
