import type { ReactNode } from 'react'
import type { Compare } from './table-order'

export type TableItem = { readonly id: string }

export type TableColumn<Item extends TableItem> = {
  readonly id: string
  readonly title: string
  readonly cell: (item: Item) => ReactNode
  readonly width?: 'hug' | 'fill' | number | undefined
  readonly numeric?: boolean | undefined
  readonly compare?: Compare<Item> | undefined
}

type Width = NonNullable<TableColumn<TableItem>['width']>

export function listWidths<Item extends TableItem>(columns: readonly TableColumn<Item>[], hasMarks: boolean): readonly Width[] {
  const widths = columns.map(({ width, numeric }): Width => width ?? (numeric ? 'hug' : 'fill'))
  return hasMarks ? ['hug', ...widths] : widths
}
