'use client'

import type { ElementType, ReactNode } from 'react'
import { Cell, edgesOf, type CellPlaces } from '../cell/cell'
import { flag, isFilled, type PolymorphicProps } from '../cell/native'
import { Mark } from '../mark/mark'
import { ring } from '../ring/ring'

export const BOX_LOOKS = ['solid', 'soft', 'raised', 'ghost', 'field'] as const
export const BOX_HEIGHTS = ['cell', 'inner', 'line', 'tall'] as const
export const BOX_SHAPES = ['cell', 'label', 'key'] as const

type BoxOwn = CellPlaces & {
  readonly look: (typeof BOX_LOOKS)[number]
  readonly tone?: 'danger' | undefined
  readonly height?: (typeof BOX_HEIGHTS)[number] | undefined
  readonly shape?: (typeof BOX_SHAPES)[number] | undefined
  readonly lines?: 'one' | 'many' | undefined
  readonly axis?: 'row' | 'column' | undefined
  readonly hug?: boolean | undefined
  readonly busy?: boolean | undefined
  readonly invalid?: boolean | undefined
  readonly input?: ReactNode
  readonly corner?: ReactNode
}

export type BoxProps<Tag extends ElementType = 'span'> = PolymorphicProps<Tag, BoxOwn>

function isSquare({ icon, children, end, iconEnd, cells, cellsEnd }: CellPlaces, input: ReactNode): boolean {
  return isFilled(icon) && ![children, end, iconEnd, cells, cellsEnd, input].some(isFilled)
}

export function Box<Tag extends ElementType = 'span'>(props: BoxProps<Tag>) {
  const { as, look, tone, height, shape, lines, axis, hug, busy, invalid, ...others } = props
  const { icon, children, end, iconEnd, cells, cellsEnd, input, corner, ...rest } = others
  const Root: ElementType = as ?? 'span'
  const places: CellPlaces = { icon: busy && isFilled(icon) ? <Mark look="spinner" /> : icon, children, end, iconEnd, cells, cellsEnd }
  return (
    <Root
      {...ring('around')}
      {...rest}
      data-block="box"
      data-look={look}
      data-tone={tone}
      data-height={height}
      data-shape={shape}
      data-lines={lines}
      data-axis={axis}
      {...edgesOf(places)}
      data-square={flag(isSquare(places, input))}
      data-hug={flag(hug)}
      data-busy={flag(busy)}
      data-invalid={flag(invalid)}
    >
      <Cell {...places} input={input} cover={busy && !isFilled(icon) && <Mark look="spinner" />} />
      {corner}
    </Root>
  )
}
