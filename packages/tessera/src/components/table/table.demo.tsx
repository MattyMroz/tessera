'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Menu, MenuItem, MenuLine } from '@mattymroz/tessera/menu'
import { Splitter } from '@mattymroz/tessera/splitter'
import { Table, type TableColumn, type TableSort } from '@mattymroz/tessera/table'
import { Text } from '@mattymroz/tessera/text'
import Ellipsis from 'lucide-react/icons/ellipsis'
import ListEnd from 'lucide-react/icons/list-end'
import Trash2 from 'lucide-react/icons/trash-2'
import X from 'lucide-react/icons/x'
import { useState } from 'react'

type Series = { readonly id: string; readonly name: string; readonly state: keyof typeof STATES; readonly chapters: number; readonly size: number }

const STATES = { Reading: 'success', Waiting: 'warning', Finished: 'info' } as const

const SERIES: readonly Series[] = [
  { id: 'train', name: 'Night train', state: 'Reading', chapters: 364, size: 8.1 },
  { id: 'harbour', name: 'Harbour lights', state: 'Reading', chapters: 208, size: 4.4 },
  { id: 'glass', name: 'The glass mountain', state: 'Waiting', chapters: 1327, size: 26.9 },
  { id: 'letters', name: 'Letters to nobody', state: 'Finished', chapters: 162, size: 3.2 },
  { id: 'orchard', name: 'Orchard', state: 'Finished', chapters: 65, size: 1.3 },
]

const NAME: TableColumn<Series> = { id: 'name', title: 'Name', cell: ({ name }) => name, compare: (first, second) => first.name.localeCompare(second.name) }

const CHAPTERS: TableColumn<Series> = {
  id: 'chapters',
  title: 'Chapters',
  numeric: true,
  cell: ({ chapters }) => chapters.toLocaleString('en'),
  compare: (first, second) => first.chapters - second.chapters,
}

const COLUMNS: readonly TableColumn<Series>[] = [
  NAME,
  { id: 'state', title: 'State', width: 'hug', cell: ({ state }) => <Badge tone={STATES[state]}>{state}</Badge> },
  CHAPTERS,
  { id: 'size', title: 'Size', numeric: true, cell: ({ size }) => `${size.toFixed(1)} GB`, compare: (first, second) => first.size - second.size },
]

export function Preview() {
  const [items, setItems] = useState(SERIES)
  const leaveOut = (id: string): readonly Series[] => items.filter((item) => item.id !== id)
  return (
    <Card title="Series" description="Everything in your library.">
      <Table
        label="Series"
        columns={COLUMNS}
        items={items}
        empty="No series yet."
        defaultChosenItems={['glass', 'letters']}
        chooseLabel={({ name }) => `Choose ${name}`}
        chooseAllLabel="Choose all series"
        actions={(item) => (
          <Menu trigger={<Button variant="ghost" icon={<Ellipsis />} label={`More about ${item.name}`} />}>
            <MenuItem icon={<ListEnd />} onSelect={() => setItems([...leaveOut(item.id), item])}>
              Move to the end
            </MenuItem>
            <MenuLine />
            <MenuItem icon={<Trash2 />} tone="danger" onSelect={() => setItems(leaveOut(item.id))}>
              Delete
            </MenuItem>
          </Menu>
        )}
      />
    </Card>
  )
}

export function Opening() {
  const [items, setItems] = useState(SERIES)
  const [sort, setSort] = useState<TableSort | null>({ column: 'chapters', direction: 'descending' })
  const [opened, setOpened] = useState('nothing')
  return (
    <Card title="Go on reading">
      <Table
        label="Go on reading"
        columns={[NAME, CHAPTERS]}
        items={items}
        empty="You have read everything."
        sort={sort}
        onSortChange={setSort}
        onSelect={({ name }) => setOpened(name)}
        actions={({ id, name }) => (
          <Button variant="ghost" icon={<X />} label={`Stop reading ${name}`} onClick={() => setItems(items.filter((item) => item.id !== id))} />
        )}
      />
      <Text kind="caption" quiet>
        Opened: {opened}. Order: {sort ? `${sort.column}, ${sort.direction}` : 'as it came'}.
      </Text>
    </Card>
  )
}

const HOURS = Array.from({ length: 12 }, (_, index) => ({ id: `${index}`, hour: `${index + 12}:00`, readers: 91 + ((index * 7919) % 412), pages: 1204 + ((index * 104_729) % 9973) }))

export function InPane() {
  return (
    <Splitter
      axis="column"
      label="Readers by the hour"
      start={
        <Card title="Readers by the hour">
          <Table
            label="Readers by the hour"
            items={HOURS}
            columns={[
              { id: 'hour', title: 'Hour', cell: ({ hour }) => hour },
              { id: 'readers', title: 'Readers', numeric: true, cell: ({ readers }) => readers },
              { id: 'pages', title: 'Pages', numeric: true, cell: ({ pages }) => pages.toLocaleString('en') },
            ]}
          />
        </Card>
      }
      end={<Card title="Yesterday">The most people read between 9 and 11 in the evening. Drag the edge, and the titles over the numbers stay.</Card>}
    />
  )
}

const LONG: Series = { id: 'long', name: 'A series with a name that is much too long for its column', state: 'Waiting', chapters: 12_345_678, size: 0 }

export function Extremes() {
  return (
    <Group axis="column">
      <Card title="Long words and narrow columns">
        <Table
          label="Long words"
          columns={[...COLUMNS, { id: 'half', title: 'Half as wide', width: 0.5, cell: ({ name }) => name }]}
          items={[LONG, ...SERIES.slice(0, 1)]}
          defaultSort={{ column: 'chapters', direction: 'ascending' }}
        />
      </Card>
      <Card title="Nothing">
        <Table label="Nothing" columns={COLUMNS} items={[]} empty="No series match." chooseLabel={({ name }) => name} chooseAllLabel="Choose all series" />
      </Card>
      <Card title="One cell">
        <Table label="One cell" columns={[{ id: 'only', title: 'Only', cell: ({ id }) => id }]} items={[{ id: '1' }]} />
      </Card>
    </Group>
  )
}
