'use client'

import ArrowDown from 'lucide-react/icons/arrow-down'
import ArrowUp from 'lucide-react/icons/arrow-up'
import { flag } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Row, ROW_MAIN, RowColumn } from '../../blocks/row/row'
import { Checkbox } from '../checkbox/checkbox'
import type { TableColumn, TableItem } from './table-columns'
import { findNextSort, readChoice, type Marks, type TableSort } from './table-order'

type TableHeadProps<Item extends TableItem> = {
  readonly columns: readonly TableColumn<Item>[]
  readonly order: TableSort | null
  readonly onOrder: (order: TableSort | null) => void
  readonly ids: readonly string[]
  readonly marks: Marks
  readonly chooseAllLabel: string | undefined
}

export function TableHead<Item extends TableItem>({ columns, order, onOrder, ids, marks, chooseAllLabel }: TableHeadProps<Item>) {
  const choice = readChoice(ids, marks.chosen)
  return (
    <Row
      role="row"
      head
      column={
        <>
          {chooseAllLabel !== undefined && (
            <RowColumn role="columnheader">
              <Checkbox
                label={chooseAllLabel}
                checked={choice === 'all'}
                mixed={choice === 'some'}
                disabled={ids.length === 0}
                onCheckedChange={(isOn) => marks.choose(ids, isOn)}
              />
            </RowColumn>
          )}
          {columns.map((column) => (
            <Title key={column.id} column={column} order={order} onOrder={onOrder} />
          ))}
        </>
      }
    />
  )
}

type TitleProps<Item extends TableItem> = Pick<TableHeadProps<Item>, 'order' | 'onOrder'> & { readonly column: TableColumn<Item> }

function Title<Item extends TableItem>({ column: { id, title, numeric, compare }, order, onOrder }: TitleProps<Item>) {
  if (!compare) {
    return (
      <RowColumn role="columnheader" numeric={numeric}>
        {title}
      </RowColumn>
    )
  }
  const direction = order?.column === id ? order.direction : undefined
  const arrow = (
    <Mark look="icon">
      {direction === 'ascending' && <ArrowUp />}
      {direction === 'descending' && <ArrowDown />}
    </Mark>
  )
  return (
    <RowColumn role="columnheader" numeric={numeric} aria-sort={direction ?? 'none'} data-chosen={flag(direction !== undefined)}>
      {numeric && arrow}
      <button {...ROW_MAIN} type="button" onClick={() => onOrder(findNextSort(order, id))}>
        {title}
      </button>
      {!numeric && arrow}
    </RowColumn>
  )
}
