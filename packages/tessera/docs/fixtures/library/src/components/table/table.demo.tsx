import { Table } from './table'

export function Preview() {
  return <Table label="Books" columns={[{ id: 'title', title: 'Title', cell: ({ title }) => title }]} items={[{ id: 'salt', title: 'Salt' }]} />
}
