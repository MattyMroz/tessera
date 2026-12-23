import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Dialog } from '@mattymroz/tessera/dialog'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Menu, MenuCheckItem, MenuGroup, MenuItem, MenuLine, MenuRadioGroup, MenuRadioItem, MenuSubmenu } from '@mattymroz/tessera/menu'
import { Tag } from '@mattymroz/tessera/tag'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import { useRef, useState } from 'react'

export function Shortcut() {
  const [used, use] = useState(0)
  return (
    <Group>
      <Button shortcut="Mod+S" onClick={() => use((before) => before + 1)}>
        Save
      </Button>
      <Dialog trigger={<Button variant="soft">Window</Button>} title="Over the page" closeLabel="Close" />
      <output>{used}</output>
    </Group>
  )
}

export function InOffField() {
  return (
    <Field label="Everything" disabled>
      <Group>
        <Button>Button</Button>
        <Button href="#link">Link</Button>
        <Menu trigger={<Button variant="soft">Menu</Button>}>
          <MenuItem onSelect={() => undefined}>Item</MenuItem>
        </Menu>
        <Tag data-given="tag" removeLabel="Remove" onRemove={() => undefined}>
          Tag
        </Tag>
      </Group>
    </Field>
  )
}

export function Words() {
  return (
    <Group columns="fit">
      <Card data-given="sentence">3 words</Card>
      <Card data-given="number">{3} words</Card>
    </Group>
  )
}

export function InMenu() {
  const button = useRef<HTMLButtonElement>(null)
  const submenu = useRef<HTMLDivElement>(null)
  const [heard, hear] = useState('')
  return (
    <Group>
      <Button onClick={() => button.current?.focus()}>Go to the menu</Button>
      <Tooltip label="What else can be done">
        <Menu ref={button} data-given="menu" aria-label="More actions" trigger={<Button variant="soft">More</Button>}>
          <MenuGroup title="Things" data-given="group">
            <MenuItem data-given="item" onSelect={() => undefined}>
              Item
            </MenuItem>
            <MenuCheckItem data-given="check" checked>
              Check
            </MenuCheckItem>
          </MenuGroup>
          <MenuLine data-given="line" />
          <MenuRadioGroup data-given="radio group" value={null}>
            <MenuRadioItem data-given="radio" value="one">
              Radio
            </MenuRadioItem>
          </MenuRadioGroup>
          <MenuSubmenu ref={submenu} data-given="submenu" title="Next" onKeyDown={({ key }) => hear(`${key} ${submenu.current?.dataset.given}`)}>
            <MenuItem onSelect={() => undefined}>Inside</MenuItem>
          </MenuSubmenu>
        </Menu>
      </Tooltip>
      <output>{heard}</output>
    </Group>
  )
}
