'use client'

import type { ElementType, ReactNode } from 'react'
import type { LINES } from '../cell/axes'
import { Cell, edgesOf, type CellPlaces } from '../cell/cell'
import { flag, isFilled, writeAxes, type NativeProps, type PolymorphicProps } from '../cell/native'
import { ring } from '../ring/ring'
import { Text } from '../text/text'
import { isWords } from '../text/words'
import { writeRowColumns, type RowColumns } from './row-columns'

export const ROW_HEIGHTS = ['cell', 'bar'] as const

export const ROW_PANEL = { 'data-slot': 'panel', 'data-place': 'free' } as const

type RowParts = {
  readonly toggle?: ReactNode
  readonly branches?: ReactNode
  readonly column?: ReactNode
}

type RowTail = { readonly end?: ReactNode; readonly actions?: ReactNode }

type RowOwn = CellPlaces &
  RowParts &
  RowTail & {
    readonly description?: ReactNode
    readonly tone?: 'danger' | undefined
    readonly level?: number | undefined
    readonly lines?: (typeof LINES)[number] | undefined
    readonly head?: boolean | undefined
  }

type RowsOwn = {
  readonly columns?: RowColumns | undefined
  readonly height?: (typeof ROW_HEIGHTS)[number] | undefined
  readonly children?: ReactNode
}

type RowPartOwn = { readonly children?: ReactNode }

export type RowProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, RowOwn>

export type RowsProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, RowsOwn>

export type RowPartProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, RowPartOwn>

export type RowSectionProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, RowPartOwn & { readonly panel?: ReactNode }>

export type RowColumnProps = NativeProps<'span', RowPartOwn & { readonly numeric?: boolean | undefined }>

export function Row<Tag extends ElementType = 'div'>(props: RowProps<Tag>) {
  const { as, description, tone, level, lines, head, toggle, branches, column, actions, ...others } = props
  const { icon, children, input, end, iconEnd, cells, cellsEnd, ...rest } = others
  const Root: ElementType = as ?? 'div'
  const hasActions = isFilled(actions)
  const places: CellPlaces = { icon, children, input, end: hasActions ? undefined : end, iconEnd, cells, cellsEnd }
  const edges = edgesOf(places)
  const isTurned = isFilled(toggle) && level === undefined
  return (
    <Root
      {...ring('inside')}
      {...rest}
      {...writeAxes(rest, { level })}
      data-block="row"
      data-tone={tone}
      data-level={flag(level !== undefined)}
      data-lines={lines}
      data-head={flag(head)}
      data-described={flag(isFilled(description))}
      {...edges}
      data-finish={hasActions ? 'actions' : isTurned ? 'icon' : edges['data-finish']}
    >
      <Cell
        {...places}
        description={description}
        ground="fill"
        input={
          <>
            {input}
            <Parts toggle={toggle} branches={branches} column={column} />
            {hasActions && <Tail end={end} actions={actions} />}
          </>
        }
      />
    </Root>
  )
}

export function Rows<Tag extends ElementType = 'div'>({ as, columns, height, children, ...rest }: RowsProps<Tag>) {
  const Root: ElementType = as ?? 'div'
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { columns: writeRowColumns(columns) })}
      data-part="rows"
      data-columns={flag(columns !== undefined)}
      data-height={height}
    >
      {children}
    </Root>
  )
}

export function RowGroup<Tag extends ElementType = 'div'>({ as, children, ...rest }: RowPartProps<Tag>) {
  const Root: ElementType = as ?? 'div'
  return (
    <Root {...rest} data-part="rowgroup">
      {children}
    </Root>
  )
}

export function RowTitle<Tag extends ElementType = 'div'>({ as, children, ...rest }: RowPartProps<Tag>) {
  const Root: ElementType = as ?? 'div'
  return (
    <Root {...rest} data-part="rowtitle">
      <Text kind="group">{children}</Text>
    </Root>
  )
}

export function RowSection<Tag extends ElementType = 'div'>({ as, panel, children, ...rest }: RowSectionProps<Tag>) {
  const Root: ElementType = as ?? 'div'
  return (
    <Root {...rest} data-part="section">
      {children}
      {panel}
    </Root>
  )
}

export function RowColumn({ numeric, children, ...rest }: RowColumnProps) {
  return (
    <span {...rest} data-slot="column" data-place="in" data-numeric={flag(numeric)}>
      {isWords(children) ? <span data-part="words">{children}</span> : children}
    </span>
  )
}

export function RowMain<Tag extends ElementType = 'button'>({ as, children, ...rest }: RowPartProps<Tag>) {
  const Root: ElementType = as ?? 'button'
  return (
    <Root {...rest} data-part="main">
      {children}
    </Root>
  )
}

export function RowEmpty({ children, ...rest }: RowPartProps) {
  return (
    <div {...rest} data-part="empty">
      {isWords(children) ? <Text quiet>{children}</Text> : children}
    </div>
  )
}

function Tail({ end, actions }: RowTail) {
  return (
    <span data-part="tail">
      {isFilled(end) && <span data-slot="end">{end}</span>}
      <span data-slot="actions" data-place="in" data-ground="fill">
        {actions}
      </span>
    </span>
  )
}

function Parts({ toggle, branches, column }: RowParts) {
  return (
    <>
      {isFilled(branches) && (
        <span data-slot="branches" aria-hidden="true">
          {branches}
        </span>
      )}
      {isFilled(toggle) && <span data-slot="toggle">{toggle}</span>}
      {column}
    </>
  )
}
