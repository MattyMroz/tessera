'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import Bell from 'lucide-react/icons/bell'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const ADDRESS = 'https://mangashift.com/projects/7f3a9c2e/chapters/0012/pages/0003/bubbles?highlight=translation-review'
const MANY = Array.from({ length: 100 }, (_, index) => index + 1)

function ignore() {
  return undefined
}

export function ItemEdge() {
  return (
    <Edge data-edge-component="item" title="Item">
      {SIZES.map((size) => (
        <div key={size} className="w-full">
          <ItemList size={size} variant="tiles">
            <Item onClick={ignore} media={<Avatar alt="">A</Avatar>} title="A" description={size} badge={<Badge>1</Badge>} actions={<Button variant="soft">Open</Button>} />
            <Item onClick={ignore} icon={<Bell />} title={LONG} description={LONG} trail="24" />
          </ItemList>
        </div>
      ))}
      <div className="w-full">
        <Card>
          <ItemList>
            <Item onClick={ignore} current icon={<Bell />} title={LONG} description={ADDRESS} badge={<Badge>New</Badge>} trail={LONG} actions={<Button variant="soft">{LONG}</Button>} />
            <Item href="#item" title={ADDRESS} />
            <Item onClick={ignore} disabled icon={<Bell />} title={LONG} description={LONG} />
            <Item href="#item" disabled title="Disabled link" />
          </ItemList>
        </Card>
      </div>
      <div className="w-full">
        <Item title="Alone and still" description={LONG} />
      </div>
      <div className="w-full">
        <ItemList>
          <Item icon={<Bell />} title="Still" description="No row of this list can be opened" trail={128} />
          <Item icon={<Bell />} title={LONG} actions={<Button size="sm">{LONG}</Button>} />
        </ItemList>
      </div>
      <div className="w-full">
        <ScrollArea aria-label="One hundred rows" maxHeight={160}>
          <ItemList>
            {MANY.map((number) => (
              <Item key={number} onClick={ignore} title={`Page ${number}`} trail={number} />
            ))}
          </ItemList>
        </ScrollArea>
      </div>
    </Edge>
  )
}
