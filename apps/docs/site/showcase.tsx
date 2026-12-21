'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import { Slider, SliderRange } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import BookOpen from 'lucide-react/icons/book-open'
import Folder from 'lucide-react/icons/folder'
import Globe from 'lucide-react/icons/globe'
import Search from 'lucide-react/icons/search'
import Sparkles from 'lucide-react/icons/sparkles'
import { useState } from 'react'

const PLACES = [
  { id: 'library', title: 'Library', icon: <BookOpen />, trail: '38' },
  { id: 'notebooks', title: 'Notebooks', icon: <Folder />, trail: '4' },
  { id: 'monitor', title: 'Web monitor', icon: <Globe />, trail: '3' },
  { id: 'ask', title: 'Ask', icon: <Sparkles />, trail: '' },
] as const

const percent = (value: number) => `${value}%`
const dollars = (value: number) => `$${value}`

export function Showcase() {
  const [place, setPlace] = useState<string>('library')
  return (
    <div className="grid grid-cols-1 items-start gap-card md:grid-cols-2 xl:grid-cols-3">
      <Card>
        <div className="flex flex-col gap-group">
          <Input aria-label="Search the library" placeholder="Search" start={<Search />} end={<Kbd size="sm">/</Kbd>} />
          <Nav aria-label="Library">
            <NavGroup label="Research">
              {PLACES.map(({ id, title, icon, trail }) => (
                <NavItem
                  key={id}
                  href={`#${id}`}
                  icon={icon}
                  trail={trail || undefined}
                  current={place === id}
                  onClick={(event) => {
                    event.preventDefault()
                    setPlace(id)
                  }}
                >
                  {title}
                </NavItem>
              ))}
            </NavGroup>
          </Nav>
          <Button variant="solid" icon={<Sparkles />}>
            New research
          </Button>
        </div>
      </Card>
      <Card>
        <div className="flex flex-col gap-card">
          <ToggleGroup aria-label="Range" defaultValue="Week">
            {['Day', 'Week', 'Month', 'Year'].map((range) => (
              <ToggleGroupItem key={range} value={range}>
                {range}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Slider label="Volume" min={0} max={100} defaultValue={60} format={percent} editLabel="Volume in percent" />
          <SliderRange label="Price" min={0} max={500} step={10} defaultValue={[120, 340]} format={dollars} ends={['$0', '$500']} gripLabels={['Lowest price', 'Highest price']} />
          <Switch defaultChecked>Show local time</Switch>
          <Checkbox defaultChecked>Remember my choice</Checkbox>
        </div>
      </Card>
      <Card>
        <CardHeader level={2} title="Ground floor" description="A1.02, revision 6" action={<Badge tone="warning" dot size="md">In review</Badge>} />
        <Tabs defaultValue="notes">
          <TabsList variant="line" aria-label="Drawing">
            <Tab value="notes">Notes</Tab>
            <Tab value="files">Files</Tab>
            <Tab value="people">People</Tab>
          </TabsList>
          <TabPanel value="notes">
            <Text as="p">Move the door of the study 20 cm to the left.</Text>
          </TabPanel>
          <TabPanel value="files">
            <Text as="p">ground-floor.dwg, site-model.skp</Text>
          </TabPanel>
          <TabPanel value="people">
            <Text as="p">Two architects and one engineer.</Text>
          </TabPanel>
        </Tabs>
        <CardActions>
          <Button variant="soft">Comment</Button>
          <Button variant="solid">Approve</Button>
        </CardActions>
      </Card>
    </div>
  )
}
