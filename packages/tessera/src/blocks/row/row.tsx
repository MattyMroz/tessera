'use client'

import type { ElementType, ReactNode } from 'react'
import type { LINES } from '../cell/axes'
import { Cell, edgesOf, type CellPlaces } from '../cell/cell'
import { flag, isFilled, type PolymorphicProps } from '../cell/native'
import { ring } from '../ring/ring'
import { Text } from '../text/text'

type RowOwn = CellPlaces & {
  readonly description?: ReactNode
  readonly tone?: 'danger' | undefined
  readonly lines?: (typeof LINES)[number] | undefined
}

export type RowProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, RowOwn>

export type RowsProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, { readonly children?: ReactNode }>

export function Row<Tag extends ElementType = 'div'>(props: RowProps<Tag>) {
  const { as, description, tone, lines, icon, children, input, end, iconEnd, cells, cellsEnd, ...rest } = props
  const Root: ElementType = as ?? 'div'
  const places: CellPlaces = { icon, children, input, end, iconEnd, cells, cellsEnd }
  return (
    <Root
      {...ring('inside')}
      {...rest}
      data-block="row"
      data-tone={tone}
      data-lines={lines}
      data-described={flag(isFilled(description))}
      {...edgesOf(places)}
    >
      <Cell {...places} description={description} ground="fill" />
    </Root>
  )
}

export function Rows<Tag extends ElementType = 'div'>({ as, children, ...rest }: RowsProps<Tag>) {
  const Root: ElementType = as ?? 'div'
  return (
    <Root {...rest} data-part="rows">
      {children}
    </Root>
  )
}

export function RowGroup<Tag extends ElementType = 'div'>({ as, children, ...rest }: RowsProps<Tag>) {
  const Root: ElementType = as ?? 'div'
  return (
    <Root {...rest} data-part="rowgroup">
      {children}
    </Root>
  )
}

export function RowTitle<Tag extends ElementType = 'div'>({ as, children, ...rest }: RowsProps<Tag>) {
  const Root: ElementType = as ?? 'div'
  return (
    <Root {...rest} data-part="rowtitle">
      <Text kind="group">{children}</Text>
    </Root>
  )
}
