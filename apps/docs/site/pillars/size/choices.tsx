'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Input } from '@mattymroz/tessera/input'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import Search from 'lucide-react/icons/search'
import Share from 'lucide-react/icons/share'
import Trash from 'lucide-react/icons/trash-2'
import { ListSample } from '../list-sample'
import { Versions } from '../versions'
import type { Size } from './sizes'

const RANGES = ['Day', 'Week', 'Month']
const ACTIONS = [
  { name: 'Rename', icon: <Pencil />, trail: 'F2' },
  { name: 'Duplicate', icon: <Copy />, trail: 'Ctrl+D' },
  { name: 'Share', icon: <Share />, trail: 'Ctrl+S' },
  { name: 'Delete', icon: <Trash />, trail: 'Del' },
]

function Sample({ size }: { readonly size: Size }) {
  return (
    <div data-size={size} className="flex w-72 max-w-full flex-col gap-card">
      <Card>
        <CardHeader level={4} title="Weekly report" description="Mondays, to four people" />
        <Input aria-label="Find a person" start={<Search />} placeholder="Find a person" />
        <ToggleGroup aria-label="Range" defaultValue="Week">
          {RANGES.map((range) => (
            <ToggleGroupItem key={range} value={range}>
              {range}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Checkbox defaultChecked>Add the chart</Checkbox>
        <CardActions>
          <Button variant="soft">Skip</Button>
          <Button variant="solid">Send</Button>
        </CardActions>
      </Card>
      <div className="w-52">
        <ListSample label="Actions" rows={ACTIONS} />
      </div>
    </div>
  )
}

export function SizeChoices() {
  return (
    <Versions
      name="pillar-size"
      question="How tall is a control when nobody asks?"
      versions={[
        {
          id: 'A',
          title: '28 px',
          good: 'A label is as big as the text around it, and the mouse hits it without care. The site uses it now.',
          bad: 'Long lists and toolbars take more room.',
          pick: true,
          sample: <Sample size="lg" />,
        },
        {
          id: 'B',
          title: '24 px',
          good: 'More fits on the screen, good for a tool you keep open all day.',
          bad: 'Labels are smaller than the text around them, and there is less to aim at.',
          sample: <Sample size="md" />,
        },
      ]}
    />
  )
}
