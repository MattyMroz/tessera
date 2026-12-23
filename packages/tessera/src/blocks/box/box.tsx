'use client'

import type { ElementType, ReactNode } from 'react'
import type { AXES, LINES } from '../cell/axes'
import { Cell, edgesOf, type CellPlaces } from '../cell/cell'
import { flag, isFilled, type PolymorphicProps } from '../cell/native'
import { Mark } from '../mark/mark'
import { ring } from '../ring/ring'

export const BOX_LOOKS = ['solid', 'soft', 'raised', 'ghost', 'field', 'bare'] as const
export const BOX_HEIGHTS = ['cell', 'inner', 'line', 'tall'] as const
export const BOX_SHAPES = ['cell', 'label', 'key'] as const

type BoxOwn = CellPlaces & {
  readonly look: (typeof BOX_LOOKS)[number]
  readonly tone?: 'danger' | undefined
  readonly height?: (typeof BOX_HEIGHTS)[number] | undefined
  readonly shape?: (typeof BOX_SHAPES)[number] | undefined
  readonly lines?: (typeof LINES)[number] | undefined
  readonly axis?: (typeof AXES)[number] | undefined
  readonly hug?: boolean | undefined
  readonly busy?: boolean | undefined
  readonly invalid?: boolean | undefined
  readonly corner?: ReactNode
}

export type BoxProps<Tag extends ElementType = 'span'> = PolymorphicProps<Tag, BoxOwn>

function isSquare({ icon, ...others }: CellPlaces): boolean {
  return isFilled(icon) && !Object.values(others).some(isFilled)
}

export function Box<Tag extends ElementType = 'span'>(props: BoxProps<Tag>) {
  const { as, look, tone, height, shape, lines, axis, hug, busy, invalid, ...others } = props
  const { icon, children, input, end, iconEnd, cells, cellsEnd, corner, ...rest } = others
  const Root: ElementType = as ?? 'span'
  const places: CellPlaces = { icon: busy && isFilled(icon) ? <Mark look="spinner" /> : icon, children, input, end, iconEnd, cells, cellsEnd }
  const isField = look === 'field'
  return (
    <Root
      {...(!isField && ring('around'))}
      {...rest}
      data-block="box"
      data-look={look}
      data-tone={tone}
      data-height={height}
      data-shape={shape}
      data-lines={lines}
      data-axis={axis}
      {...edgesOf(places)}
      data-square={flag(isSquare(places))}
      data-typed={flag(isFilled(input))}
      data-hug={flag(hug)}
      data-busy={flag(busy)}
      data-invalid={flag(invalid)}
    >
      <Cell {...places} cover={busy && !isFilled(icon) && <Mark look="spinner" />} edge={isField} ground={look === 'solid' ? 'ink' : 'fill'} />
      {isFilled(corner) && <span data-slot="corner">{corner}</span>}
    </Root>
  )
}
