import { Avatar } from '@mattymroz/tessera/avatar'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Dialog } from '@mattymroz/tessera/dialog'
import { Group } from '@mattymroz/tessera/group'
import { Menu, MenuItem, MenuSubmenu } from '@mattymroz/tessera/menu'
import { Progress } from '@mattymroz/tessera/progress'
import { Select } from '@mattymroz/tessera/select'
import { Slider } from '@mattymroz/tessera/slider'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Bell from 'lucide-react/icons/bell'

const ITEMS = [
  { id: 'one', title: 'One' },
  { id: 'two', title: 'Two' },
]

function readOther(): 'ltr' | 'rtl' {
  return document.documentElement.dir === 'rtl' ? 'ltr' : 'rtl'
}

function Things() {
  return (
    <>
      <Slider label="Volume" bare defaultValue={40} />
      <Progress label="Pages" value={25} variant="line" />
      <Group>
        <ToggleGroup label="Tiles" defaultValue="b">
          <ToggleGroupItem value="a">First</ToggleGroupItem>
          <ToggleGroupItem value="b">Middle</ToggleGroupItem>
          <ToggleGroupItem value="c">Last</ToggleGroupItem>
        </ToggleGroup>
        <Button variant="soft" icon={<Bell />} label="Bell" />
        <Avatar label="Ada Lovelace" status={{ tone: 'success', label: 'online' }} />
      </Group>
      <Group>
        <Menu trigger={<Button variant="soft">Menu</Button>}>
          <MenuSubmenu title="More">
            <MenuItem onSelect={() => undefined}>Inside</MenuItem>
          </MenuSubmenu>
        </Menu>
        <Dialog trigger={<Button variant="soft">Dialog</Button>} title="Window" closeLabel="Close" />
        <Select label="Select" items={ITEMS} placeholder="Choose" defaultValue="one" />
      </Group>
    </>
  )
}

export function Whole() {
  return (
    <Group axis="column">
      <Things />
    </Group>
  )
}

export function InGroup() {
  return (
    <Group axis="column" dir={readOther()}>
      <Things />
    </Group>
  )
}

export function InCard() {
  return (
    <Card dir={readOther()}>
      <Things />
    </Card>
  )
}

export function InBox() {
  return (
    <div dir={readOther()}>
      <Whole />
    </div>
  )
}
