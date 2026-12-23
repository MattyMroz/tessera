'use client'

import { Select as BaseSelect } from '@base-ui/react/select'
import { useAnchor } from '../../behavior/anchor'
import { PRESSED } from '../../blocks/cell/cell'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Mark } from '../../blocks/mark/mark'
import { Pill } from '../../blocks/pill/pill'
import { Row, RowGroup, Rows, RowTitle } from '../../blocks/row/row'
import { Surface } from '../../blocks/surface/surface'
import { View } from '../../blocks/view/view'
import type { SelectDrive } from './select-drive'
import type { SelectItem, SelectProps } from './select'

type SelectListProps = { readonly items: SelectProps['items']; readonly drive: SelectDrive }

export function SelectList({ items, drive }: SelectListProps) {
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
      <BaseSelect.Popup {...LAYER_CONTENT}>
        <Surface level="popup">
          <View>
            <BaseSelect.List render={<Rows />}>
              <Pill look="hover" />
              {items.map((item) =>
                'items' in item ? (
                  <BaseSelect.Group key={item.title} render={<RowGroup />}>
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
          </View>
        </Surface>
      </BaseSelect.Popup>
    </BaseSelect.Positioner>
  )
}

function SelectRow({ id, title, icon, end, description, disabled }: SelectItem) {
  const sign = <BaseSelect.ItemIndicator keepMounted render={(_, { selected }) => <Mark look={selected ? 'check' : 'icon'}>{!selected && icon}</Mark>} />
  return (
    <BaseSelect.Item value={id} disabled={disabled} render={<Row icon={sign} end={end} description={description} {...PRESSED} />}>
      <BaseSelect.ItemText>{title}</BaseSelect.ItemText>
    </BaseSelect.Item>
  )
}
