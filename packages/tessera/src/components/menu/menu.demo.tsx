'use client'

import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Menu, MenuCheckItem, MenuGroup, MenuItem, MenuLine, MenuRadioGroup, MenuRadioItem, MenuSubmenu } from '@mattymroz/tessera/menu'
import { Text } from '@mattymroz/tessera/text'
import ChevronDown from 'lucide-react/icons/chevron-down'
import ClipboardPaste from 'lucide-react/icons/clipboard-paste'
import Copy from 'lucide-react/icons/copy'
import Download from 'lucide-react/icons/download'
import FolderInput from 'lucide-react/icons/folder-input'
import Keyboard from 'lucide-react/icons/keyboard'
import Layers from 'lucide-react/icons/layers'
import Pencil from 'lucide-react/icons/pencil'
import Scissors from 'lucide-react/icons/scissors'
import Settings from 'lucide-react/icons/settings'
import Trash2 from 'lucide-react/icons/trash-2'
import ZoomIn from 'lucide-react/icons/zoom-in'
import ZoomOut from 'lucide-react/icons/zoom-out'
import { useState } from 'react'

const CHAPTERS = Array.from({ length: 60 }, (_, index) => `Chapter ${index + 1}`)

const MORE = <ChevronDown />

type PickProps = { readonly onPick: (what: string) => void }

function MoveAndExport({ onPick }: PickProps) {
  return (
    <>
      <MenuSubmenu icon={<FolderInput />} title="Move to">
        <MenuItem onSelect={() => onPick('Moved to Reading')}>Reading</MenuItem>
        <MenuItem onSelect={() => onPick('Moved to Finished')}>Finished</MenuItem>
        <MenuSubmenu title="Another shelf">
          <MenuItem onSelect={() => onPick('Moved to Classics')}>Classics</MenuItem>
          <MenuItem onSelect={() => onPick('Moved to Unread')}>Unread since spring</MenuItem>
        </MenuSubmenu>
      </MenuSubmenu>
      <MenuSubmenu icon={<Download />} title="Export" description="Pictures or one file">
        <MenuItem description="One picture for every page" onSelect={() => onPick('Exported as pictures')}>
          Pictures
        </MenuItem>
        <MenuItem description="All pages in one file" onSelect={() => onPick('Exported as PDF')}>
          PDF
        </MenuItem>
        <MenuItem disabled onSelect={() => onPick('Never')}>
          Layers
        </MenuItem>
      </MenuSubmenu>
    </>
  )
}

function EditMenu({ onPick }: PickProps) {
  return (
    <Menu
      trigger={
        <Button variant="soft" iconEnd={MORE}>
          Edit
        </Button>
      }
    >
      <MenuItem icon={<Pencil />} shortcut="F2" onSelect={() => onPick('Rename')}>
        Rename
      </MenuItem>
      <MenuItem icon={<Copy />} shortcut="Mod+D" onSelect={() => onPick('Duplicate')}>
        Duplicate
      </MenuItem>
      <MenuLine />
      <MenuItem icon={<Scissors />} shortcut="Mod+X" onSelect={() => onPick('Cut')}>
        Cut
      </MenuItem>
      <MenuItem icon={<ClipboardPaste />} shortcut="Mod+Shift+V" onSelect={() => onPick('Paste as text')}>
        Paste as text
      </MenuItem>
      <MoveAndExport onPick={onPick} />
      <MenuLine />
      <MenuItem icon={<Trash2 />} tone="danger" shortcut="Delete" onSelect={() => onPick('Delete')}>
        Delete
      </MenuItem>
    </Menu>
  )
}

function ViewMenu({ onPick }: PickProps) {
  const [shown, setShown] = useState<readonly string[]>(['Grid', 'Guides'])
  const [order, setOrder] = useState<'name' | 'date' | 'size'>('name')
  const turn = (what: string, isOn: boolean): void => {
    setShown(isOn ? [...shown, what] : shown.filter((one) => one !== what))
    onPick(`${what} ${isOn ? 'on' : 'off'}`)
  }
  return (
    <Menu
      trigger={
        <Button variant="soft" iconEnd={MORE}>
          View
        </Button>
      }
    >
      <MenuCheckItem shortcut="G" checked={shown.includes('Grid')} onCheckedChange={(isOn) => turn('Grid', isOn)}>
        Grid
      </MenuCheckItem>
      <MenuCheckItem checked={shown.includes('Rulers')} onCheckedChange={(isOn) => turn('Rulers', isOn)}>
        Rulers
      </MenuCheckItem>
      <MenuCheckItem description="They stay while you draw" checked={shown.includes('Guides')} onCheckedChange={(isOn) => turn('Guides', isOn)}>
        Guides
      </MenuCheckItem>
      <MenuRadioGroup title="Sort by" value={order} onValueChange={setOrder}>
        <MenuRadioItem value="name">Name</MenuRadioItem>
        <MenuRadioItem value="date">Date added</MenuRadioItem>
        <MenuRadioItem value="size">Size</MenuRadioItem>
      </MenuRadioGroup>
    </Menu>
  )
}

export function Preview() {
  const [done, setDone] = useState('Nothing chosen yet')
  return (
    <Group>
      <EditMenu onPick={setDone} />
      <ViewMenu onPick={setDone} />
      <Text quiet>{done}</Text>
    </Group>
  )
}

export function StayAndGo() {
  const [zoom, setZoom] = useState(100)
  return (
    <Group>
      <Menu trigger={<Button variant="soft">Page</Button>}>
        <MenuItem stay icon={<ZoomIn />} shortcut="Mod+Plus" onSelect={() => setZoom((now) => now + 25)}>
          Zoom in
        </MenuItem>
        <MenuItem stay icon={<ZoomOut />} shortcut="Mod+-" disabled={zoom <= 25} onSelect={() => setZoom((now) => now - 25)}>
          Zoom out
        </MenuItem>
        <MenuLine />
        <MenuItem icon={<Keyboard />} href="#shortcuts">
          All shortcuts
        </MenuItem>
      </Menu>
      <Text quiet numeric>{`The page is at ${zoom}%`}</Text>
    </Group>
  )
}

export function Long() {
  return (
    <Menu trigger={<Button variant="soft">Chapters</Button>}>
      {CHAPTERS.map((chapter) => (
        <MenuItem key={chapter} onSelect={() => undefined}>
          {chapter}
        </MenuItem>
      ))}
    </Menu>
  )
}

export function InRow() {
  return (
    <Menu trigger={<Button variant="soft" icon={<Settings />} label="Settings" />}>
      <MenuItem onSelect={() => undefined}>Sign out</MenuItem>
    </Menu>
  )
}

export function Extremes() {
  return (
    <Menu defaultOpen trigger={<Button variant="soft">Edges</Button>}>
      <MenuGroup title="A title that is longer than the widest menu there can be in this place">
        <MenuItem icon={<Layers />} shortcut="Mod+Alt+Shift+M" description="https://tessera.example/library/chapters/a-very-long-address-without-a-single-space" onSelect={() => undefined}>
          Move every chapter of this title to the archive of the previous year
        </MenuItem>
        <MenuItem disabled shortcut="Mod+P" onSelect={() => undefined}>
          Off
        </MenuItem>
        <MenuItem onSelect={() => undefined}>A</MenuItem>
      </MenuGroup>
    </Menu>
  )
}
