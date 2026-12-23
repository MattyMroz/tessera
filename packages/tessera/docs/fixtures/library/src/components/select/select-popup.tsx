import { Select as Base } from '@base-ui/react/select'
import { Row } from '../../blocks/row/row'
import type { SelectProps } from './select'

export function SelectPopup({ items, side }: Pick<SelectProps, 'items' | 'side'>) {
  return (
    <Base.Portal>
      <Base.Positioner side={side ?? 'bottom'}>
        <Base.Popup>
          {items.map(({ title }) => (
            <Row key={title}>{title}</Row>
          ))}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  )
}
