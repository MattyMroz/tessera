import type { ReactNode } from 'react'
import { Row } from '../../blocks/row/row'
import { Button } from '../button/button'
import type { Compare, TableSort } from './table-order'

export type TableColumn<Item> = {
  readonly id: string
  readonly title: string
  readonly label?: string
  readonly cell: (item: Item) => ReactNode
  readonly compare?: Compare<Item>
}

type Choosing<Item> =
  | { readonly onChosenItemsChange: (ids: readonly string[]) => void; readonly chosenItems?: readonly string[]; readonly chooseLabel: (item: Item) => string }
  | { readonly onChosenItemsChange?: never; readonly chosenItems?: never; readonly chooseLabel?: never }

export type TableProps<Item extends { readonly id: string }> = Choosing<Item> & {
  readonly label: string
  readonly columns: readonly TableColumn<Item>[]
  readonly items: readonly Item[]
  readonly sort?: TableSort | null
}

export function Table<Item extends { readonly id: string }>(props: TableProps<Item>) {
  const { label, columns, items } = props
  const sort = props.sort ?? null
  const chosen = props.chosenItems ?? []
  return (
    <div role="table" aria-label={label} data-sort={sort?.column} data-chosen={chosen.length}>
      <Row head>
        {columns.map(({ id, title, label }) => (
          <Button key={id} label={label ?? ''}>
            {title}
          </Button>
        ))}
      </Row>
      {items.map((item) => (
        <Row key={item.id}>
          {columns.map((column) => (
            <span key={column.id} title={column.label ?? 'none'}>
              {column.cell(item)}
            </span>
          ))}
        </Row>
      ))}
    </div>
  )
}
