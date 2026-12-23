import type { RING_PLACES } from '../../blocks/ring/ring'
import { Row } from '../../blocks/row/row'
import { type ButtonProps } from '../button/button'
import { nameMoment, type Moment } from './sortable-list-drive'

export type SortableItem = {
  readonly id: string
  readonly title: string
  readonly icon?: ButtonProps['icon']
  readonly ring?: (typeof RING_PLACES)[number]
}

type Order =
  | { readonly order: readonly string[]; readonly onOrderChange?: (order: readonly string[]) => void }
  | { readonly order?: never; readonly onOrderChange?: (order: readonly string[]) => void }

export type SortableListProps = Order & {
  readonly label: string
  readonly items: readonly SortableItem[]
  readonly momentLabel: (item: SortableItem, moment: Moment, place: number) => string
}

export function SortableList({ label, items, order, onOrderChange, momentLabel }: SortableListProps) {
  const places = order ?? items.map(({ id }) => id)
  return (
    <div role="list" aria-label={label} onDrop={() => onOrderChange?.(places)}>
      {items.map((item, place) => (
        <Row key={item.id} icon={item.icon}>
          {momentLabel(item, nameMoment(place), place)}
        </Row>
      ))}
    </div>
  )
}
