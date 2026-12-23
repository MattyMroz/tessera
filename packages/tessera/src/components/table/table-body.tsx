'use client'

import type { MouseEvent, ReactNode } from 'react'
import { findHeir } from '../../behavior/focus-after-removal'
import { comesFromControl } from '../../behavior/inner-controls'
import { useLinkTag } from '../../behavior/link-scope'
import { useRowFocus, type RowFocus } from '../../behavior/row-focus'
import { listControls } from '../../behavior/things'
import { PRESSED } from '../../blocks/cell/cell'
import { flag, isFilled } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Pill } from '../../blocks/pill/pill'
import { Row, RowColumn, RowEmpty, RowGroup, RowMain } from '../../blocks/row/row'
import { Text } from '../../blocks/text/text'
import { Checkbox } from '../checkbox/checkbox'
import type { TableColumn, TableItem } from './table-columns'
import type { Marks } from './table-order'

type Shared<Item extends TableItem> = {
  readonly columns: readonly TableColumn<Item>[]
  readonly marks: Marks
  readonly chooseLabel: ((item: Item) => string) | undefined
  readonly actions: ((item: Item) => ReactNode) | undefined
  readonly href: ((item: Item) => string) | undefined
  readonly onSelect: ((item: Item) => void) | undefined
}

type TableBodyProps<Item extends TableItem> = Shared<Item> & { readonly rows: readonly Item[]; readonly empty: ReactNode }

export function TableBody<Item extends TableItem>({ rows, empty, ...shared }: TableBodyProps<Item>) {
  const focus = useRowFocus(rows, {
    findNext: (before, gone) => findHeir(listIds(before), listIds(rows), gone),
    focusIn: focusSameControl,
  })
  return (
    <RowGroup role="rowgroup">
      <Pill look="chosen" />
      <Pill look="hover" />
      {rows.map((item) => (
        <Line key={item.id} item={item} focus={focus} {...shared} />
      ))}
      {rows.length === 0 && isFilled(empty) && (
        <RowEmpty role="row">
          <Text as="div" role="cell" quiet>
            {empty}
          </Text>
        </RowEmpty>
      )}
    </RowGroup>
  )
}

type LineProps<Item extends TableItem> = Shared<Item> & { readonly item: Item; readonly focus: RowFocus }

function Line<Item extends TableItem>({ item, columns, marks, chooseLabel, actions, href, onSelect, focus }: LineProps<Item>) {
  const isChosen = marks.chosen.has(item.id)
  const opens = href !== undefined || onSelect !== undefined
  const own = actions?.(item)
  const choose = chooseLabel && ((isOn: boolean): void => marks.choose([item.id], isOn))
  const press = (event: MouseEvent<HTMLElement>): void => {
    if (!comesFromControl(event)) choose?.(!isChosen)
  }
  return (
    <Row
      ref={(row: HTMLElement | null) => focus.attach(item.id, row)}
      role="row"
      {...((opens || choose !== undefined) && PRESSED)}
      data-chosen={flag(isChosen)}
      actions={isFilled(own) && <Group role="cell">{own}</Group>}
      onClick={press}
      onFocus={(event) => focus.enter(item.id, event)}
      onBlur={focus.leave}
      column={
        <>
          {chooseLabel && (
            <RowColumn role="cell">
              <Checkbox label={chooseLabel(item)} checked={isChosen} onCheckedChange={choose} />
            </RowColumn>
          )}
          {columns.map(({ id, cell, numeric }, index) => (
            <RowColumn key={id} role={index === 0 ? 'rowheader' : 'cell'} numeric={numeric}>
              {index === 0 && opens ? (
                <Opener address={href?.(item)} onPress={() => onSelect?.(item)}>
                  {cell(item)}
                </Opener>
              ) : (
                cell(item)
              )}
            </RowColumn>
          ))}
        </>
      }
    />
  )
}

type OpenerProps = { readonly address: string | undefined; readonly onPress: () => void; readonly children: ReactNode }

function Opener({ address, onPress, children }: OpenerProps) {
  const link = useLinkTag()
  const way = address === undefined ? ({ as: 'button', type: 'button' } as const) : { as: link, href: address }
  return (
    <RowMain {...way} onClick={onPress}>
      {children}
    </RowMain>
  )
}

function focusSameControl(row: HTMLElement, control: number): void {
  const controls = listControls(row)
  const same = controls[control] ?? controls.at(-1)
  same?.focus()
}

function listIds(items: readonly TableItem[]): readonly string[] {
  return items.map(({ id }) => id)
}
