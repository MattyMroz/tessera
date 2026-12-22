'use client'

import { Item } from '@mattymroz/tessera/item'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { SortableList, type SortableLabels } from '@mattymroz/tessera/sortable-list'
import { useState } from 'react'
import * as demos from '../../../../content/sortable-list/demos'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const ADDRESS = 'https://mangashift.com/projects/7f3a9c2e/chapters/0012/pages/0003/bubbles?highlight=translation-review'
const LABELS: SortableLabels = {
  handle: (name) => `Move ${name}`,
  hint: 'Space lifts the row',
  lifted: (name, place, count) => `${name} lifted, ${place} of ${count}`,
  moved: (name, place, count) => `${name}, ${place} of ${count}`,
  dropped: (name, place, count) => `${name} put down, ${place} of ${count}`,
  cancelled: (name, place) => `${name} back in ${place}`,
}
const SHORT = [
  { id: 'a', name: 'A' },
  { id: 'long', name: LONG },
]
const WIDE = [
  { id: 'address', name: ADDRESS },
  { id: 'b', name: 'B' },
]
const MANY = Array.from({ length: 100 }, (_, index) => ({ id: String(index + 1), name: `Page ${index + 1}` }))

function Rows({ rows, label, ...look }: { readonly rows: readonly { readonly id: string; readonly name: string }[]; readonly label: string; readonly size?: (typeof SIZES)[number]; readonly numbers?: boolean; readonly variant?: 'plain'; readonly disabled?: boolean }) {
  const [items, setItems] = useState(rows)
  return (
    <SortableList {...look} aria-label={label} items={items} onItemsChange={setItems} labels={LABELS}>
      {({ name }) => <Item title={name} description={name.length > 1 ? name : undefined} trail="24" />}
    </SortableList>
  )
}

function Shelf() {
  return (
    <div data-testid="shelf" className="flex w-160 flex-wrap items-start justify-center gap-card">
      {Object.entries(demos).map(([name, Demo]) => (
        <div key={name} data-demo={name} className="flex w-full flex-wrap justify-center gap-card p-4">
          <Demo />
        </div>
      ))}
    </div>
  )
}

export function SortableListEdge() {
  return (
    <>
      <Shelf />
      <Edge data-edge-component="sortable-list" title="Sortable list">
        {SIZES.map((size) => (
          <div key={size} className="w-full">
            <Rows label={`Rows ${size}`} size={size} rows={SHORT} />
          </div>
        ))}
        <div className="w-full">
          <Rows label="Long names with numbers" numbers rows={WIDE} />
        </div>
        <div className="w-full">
          <Rows label="Plain rows" variant="plain" rows={WIDE} />
        </div>
        <div className="w-full">
          <Rows label="Disabled rows" disabled rows={SHORT} />
        </div>
        <div className="w-full">
          <Rows label="One row" rows={SHORT.slice(0, 1)} />
        </div>
        <div className="w-full">
          <ScrollArea aria-label="One hundred rows" maxHeight={200}>
            <Rows label="One hundred rows" numbers rows={MANY} />
          </ScrollArea>
        </div>
      </Edge>
    </>
  )
}
