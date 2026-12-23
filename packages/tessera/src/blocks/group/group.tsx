import type { ElementType, ReactNode } from 'react'
import { flag, writeAxes, type PolymorphicProps } from '../cell/native'
import { writeColumns, type Columns } from './columns'

export const GROUP_GAPS = ['seam', 'inset', 'gap', 'near', 'stack', 'section', 'pad'] as const
export const GROUP_ALIGNS = ['start', 'center', 'end', 'stretch'] as const
export const THRESHOLDS = ['side', 'medium', 'wide'] as const
export const SIZES = ['sm', 'md', 'lg', 'xl'] as const

type GroupOwn = {
  readonly axis?: 'row' | 'column' | undefined
  readonly gap?: (typeof GROUP_GAPS)[number] | undefined
  readonly columns?: Columns | undefined
  readonly span?: number | undefined
  readonly align?: (typeof GROUP_ALIGNS)[number] | undefined
  readonly spread?: boolean | undefined
  readonly wrap?: boolean | undefined
  readonly below?: (typeof THRESHOLDS)[number] | undefined
  readonly size?: (typeof SIZES)[number] | undefined
  readonly accent?: string | undefined
  readonly children?: ReactNode
}

export type GroupProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, GroupOwn>

export function Group<Tag extends ElementType = 'div'>(props: GroupProps<Tag>) {
  const { as, axis, gap, columns, span, align, spread, wrap, below, size, accent, children, ...rest } = props
  const Root: ElementType = as ?? 'div'
  const direction = axis ?? 'row'
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { columns: columns && writeColumns(columns), span })}
      data-block="group"
      data-axis={direction}
      data-gap={gap ?? (direction === 'row' ? 'near' : 'stack')}
      data-columns={flag(columns !== undefined)}
      data-span={flag(span !== undefined)}
      data-align={align}
      data-spread={flag(spread)}
      data-wrap={flag(wrap)}
      data-below={below}
      data-size={size}
      data-accent={accent}
    >
      {children}
    </Root>
  )
}
