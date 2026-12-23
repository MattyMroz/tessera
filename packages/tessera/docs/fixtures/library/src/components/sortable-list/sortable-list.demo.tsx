import { SortableList } from './sortable-list'

export function Preview() {
  return <SortableList label="Chapters" items={[{ id: 'one', title: 'Salt' }]} momentLabel={({ title }, moment) => `${title} ${moment}`} />
}
