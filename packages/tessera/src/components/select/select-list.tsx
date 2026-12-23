'use client'

import { Select as BaseSelect } from '@base-ui/react/select'
import { useId } from 'react'
import { useAnchor } from '../../behavior/anchor'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Mark } from '../../blocks/mark/mark'
import { Pill } from '../../blocks/pill/pill'
import { Row, RowGroup, Rows, RowTitle } from '../../blocks/row/row'
import { Surface } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { View } from '../../blocks/view/view'
import type { SelectDrive } from './select-drive'
import type { SelectItem, SelectProps } from './select'

type SelectListProps = Pick<SelectProps, 'items' | 'empty'> & { readonly drive: SelectDrive }

export function SelectList({ items, empty, drive }: SelectListProps) {
  const sentence = useId()
  const isEmpty = items.every((item) => 'items' in item && item.items.length === 0)
  const { ref: measure, ...place } = useAnchor('below')
  const { attachLayer, readDown, readAcross } = drive
  const attach = (layer: HTMLElement | null): void => {
    measure(layer)
    attachLayer(layer)
  }
  return (
    <BaseSelect.Positioner
      {...place}
      ref={attach}
      alignItemWithTrigger={false}
      sideOffset={readDown}
      alignOffset={readAcross}
      render={<Layer place="over" />}
    >
      <BaseSelect.Popup {...LAYER_CONTENT} aria-describedby={isEmpty ? sentence : undefined}>
        <Surface level="popup">
          <View>
            {isEmpty ? (
              <Rows>
                <Row lines="many">
                  <Text id={sentence} quiet>
                    {empty}
                  </Text>
                </Row>
              </Rows>
            ) : (
              <SelectRows items={items} />
            )}
          </View>
        </Surface>
      </BaseSelect.Popup>
    </BaseSelect.Positioner>
  )
}

function SelectRows({ items }: Pick<SelectProps, 'items'>) {
  return (
    <BaseSelect.List render={<Rows />}>
      <Pill look="hover" />
      {items.map((item, place) =>
        'items' in item ? (
          <BaseSelect.Group key={place} render={<RowGroup />}>
            <BaseSelect.GroupLabel render={<RowTitle />}>{item.title}</BaseSelect.GroupLabel>
            {item.items.map((one) => (
              <SelectRow key={one.id} {...one} />
            ))}
          </BaseSelect.Group>
        ) : (
          <SelectRow key={item.id} {...item} />
        ),
      )}
    </BaseSelect.List>
  )
}

function SelectRow({ id, title, icon, end, description, disabled }: SelectItem) {
  const sign = <BaseSelect.ItemIndicator keepMounted render={(_, { selected }) => <Mark look={selected ? 'check' : 'icon'}>{!selected && icon}</Mark>} />
  return (
    <BaseSelect.Item value={id} disabled={disabled} render={<Row icon={sign} end={end} description={description} data-press="" />}>
      <BaseSelect.ItemText>{title}</BaseSelect.ItemText>
    </BaseSelect.Item>
  )
}
