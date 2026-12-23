'use client'

import type { ReactNode } from 'react'
import { useControlled } from '../../behavior/controlled'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Rows } from '../../blocks/row/row'
import { View } from '../../blocks/view/view'
import { TableBody } from './table-body'
import { listWidths, type TableColumn, type TableItem } from './table-columns'
import { TableHead } from './table-head'
import { chooseItems, sortItems, type TableSort } from './table-order'

export type { TableColumn, TableItem } from './table-columns'
export type { TableSort } from './table-order'

type TableChoice<Item extends TableItem> =
  | {
      readonly chooseLabel: (item: Item) => string
      readonly chooseAllLabel: string
      readonly chosenItems?: readonly string[] | undefined
      readonly defaultChosenItems?: readonly string[] | undefined
      readonly onChosenItemsChange?: ((items: readonly string[]) => void) | undefined
    }
  | {
      readonly chooseLabel?: undefined
      readonly chooseAllLabel?: undefined
      readonly chosenItems?: undefined
      readonly defaultChosenItems?: undefined
      readonly onChosenItemsChange?: undefined
    }

type TableOwn<Item extends TableItem> = TableChoice<Item> & {
  readonly label: string
  readonly columns: readonly TableColumn<Item>[]
  readonly items: readonly Item[]
  readonly empty?: ReactNode
  readonly sort?: TableSort | null | undefined
  readonly defaultSort?: TableSort | null | undefined
  readonly onSortChange?: ((sort: TableSort | null) => void) | undefined
  readonly actions?: ((item: Item) => ReactNode) | undefined
  readonly href?: ((item: Item) => string) | undefined
  readonly onSelect?: ((item: Item) => void) | undefined
}

export type TableProps<Item extends TableItem> = NativeProps<'div', TableOwn<Item>>

const NONE: readonly string[] = []

export function Table<Item extends TableItem>(props: TableProps<Item>) {
  const { label, columns, items, empty, sort, defaultSort, onSortChange, actions, href, onSelect, ...others } = props
  const { chooseLabel, chooseAllLabel, chosenItems, defaultChosenItems, onChosenItemsChange, ...rest } = others
  const [order, setOrder] = useControlled<TableSort | null>(sort, defaultSort ?? null, onSortChange)
  const [chosen, setChosen] = useControlled(chosenItems, defaultChosenItems ?? NONE, onChosenItemsChange)
  const rows = sortItems(items, order, columns.find(({ id }) => id === order?.column)?.compare)
  const choose = (ids: readonly string[], isOn: boolean): void => setChosen(chooseItems(chosen, ids, isOn))
  const marks = { chosen: new Set(chosen), choose }
  const hasControls = [chooseLabel, actions, href, onSelect, ...columns.map(({ compare }) => compare)].some((given) => given !== undefined)
  return (
    <View axis="both" {...(hasControls && { tabIndex: -1 })}>
      <Rows {...rest} {...BARE} role="table" aria-label={label} columns={listWidths(columns, chooseLabel !== undefined)} height="bar">
        <TableHead columns={columns} order={order} onOrder={setOrder} ids={items.map(({ id }) => id)} marks={marks} chooseAllLabel={chooseAllLabel} />
        <TableBody rows={rows} columns={columns} empty={empty} marks={marks} chooseLabel={chooseLabel} actions={actions} href={href} onSelect={onSelect} />
      </Rows>
    </View>
  )
}
