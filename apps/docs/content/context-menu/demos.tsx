'use client'

import { Card } from '@mattymroz/tessera/card'
import { ContextMenu, ContextMenuArea, ContextMenuContent } from '@mattymroz/tessera/context-menu'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuContent,
  MenuSubmenuTrigger,
  MenuTrigger,
} from '@mattymroz/tessera/menu'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { Text } from '@mattymroz/tessera/text'
import Blend from 'lucide-react/icons/blend'
import BringToFront from 'lucide-react/icons/bring-to-front'
import ClipboardPaste from 'lucide-react/icons/clipboard-paste'
import Copy from 'lucide-react/icons/copy'
import Ellipsis from 'lucide-react/icons/ellipsis'
import FlipHorizontal2 from 'lucide-react/icons/flip-horizontal-2'
import FlipVertical2 from 'lucide-react/icons/flip-vertical-2'
import Image from 'lucide-react/icons/image'
import Layers from 'lucide-react/icons/layers'
import Link2 from 'lucide-react/icons/link-2'
import Redo2 from 'lucide-react/icons/redo-2'
import RotateCcw from 'lucide-react/icons/rotate-ccw'
import RotateCw from 'lucide-react/icons/rotate-cw'
import Scissors from 'lucide-react/icons/scissors'
import SendToBack from 'lucide-react/icons/send-to-back'
import Table2 from 'lucide-react/icons/table-2'
import Trash2 from 'lucide-react/icons/trash-2'
import Undo2 from 'lucide-react/icons/undo-2'
import { useState } from 'react'

const CHAPTERS = ['Winter', 'The letter', 'The road home']
const FILE_ACTIONS = (
  <>
    <MenuItem>Open</MenuItem>
    <MenuItem>Rename</MenuItem>
    <MenuSeparator />
    <MenuItem tone="danger">Delete</MenuItem>
  </>
)

export function Preview() {
  return (
    <ContextMenu>
      <ContextMenuArea>
        <div
          role="group"
          aria-label="Page 12"
          tabIndex={0}
          data-focus="outer"
          data-recipe="surface"
          data-level="raised"
          data-surface=""
          data-inset="card"
          className="grid h-64 w-full place-items-center"
        >
          <Text variant="description">Right-click anywhere here, or press and hold</Text>
        </div>
      </ContextMenuArea>
      <ContextMenuContent>
        <MenuItem icon={<Undo2 />} trail="Ctrl+Z">
          Undo
        </MenuItem>
        <MenuItem icon={<Redo2 />} trail="Ctrl+Y" disabled>
          Redo
        </MenuItem>
        <MenuSeparator />
        <MenuItem icon={<Scissors />} trail="Ctrl+X">
          Cut
        </MenuItem>
        <MenuItem icon={<Copy />} trail="Ctrl+C">
          Copy
        </MenuItem>
        <MenuItem icon={<ClipboardPaste />} trail="Ctrl+V">
          Paste
        </MenuItem>
        <MenuSubmenu>
          <MenuSubmenuTrigger>Paste special</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem trail="Ctrl+Shift+V">Text alone</MenuItem>
            <MenuItem>Keep the style</MenuItem>
            <MenuSubmenu>
              <MenuSubmenuTrigger>As</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuItem icon={<Image />}>Image</MenuItem>
                <MenuItem icon={<Link2 />}>Link</MenuItem>
                <MenuItem icon={<Table2 />} disabled>
                  Table
                </MenuItem>
              </MenuSubmenuContent>
            </MenuSubmenu>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSeparator />
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<Layers />}>Arrange</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem icon={<BringToFront />} trail="Ctrl+]">
              Bring to front
            </MenuItem>
            <MenuItem icon={<SendToBack />} trail="Ctrl+[">
              Send to back
            </MenuItem>
            <MenuSeparator />
            <MenuSubmenu>
              <MenuSubmenuTrigger>Align</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuItem>Left</MenuItem>
                <MenuItem>Center</MenuItem>
                <MenuItem>Right</MenuItem>
                <MenuSeparator />
                <MenuItem>Top</MenuItem>
                <MenuItem>Middle</MenuItem>
                <MenuItem>Bottom</MenuItem>
              </MenuSubmenuContent>
            </MenuSubmenu>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<RotateCw />}>Turn</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem icon={<RotateCw />}>To the right</MenuItem>
            <MenuItem icon={<RotateCcw />}>To the left</MenuItem>
            <MenuSeparator />
            <MenuItem icon={<FlipHorizontal2 />}>Flip across</MenuItem>
            <MenuItem icon={<FlipVertical2 />}>Flip down</MenuItem>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<Blend />}>Blend</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuRadioGroup defaultValue="normal">
              <MenuRadioItem value="normal">Normal</MenuRadioItem>
              <MenuRadioItem value="multiply">Multiply</MenuRadioItem>
              <MenuRadioItem value="screen">Screen</MenuRadioItem>
              <MenuRadioItem value="overlay">Overlay</MenuRadioItem>
            </MenuRadioGroup>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Page 12</MenuGroupLabel>
          <MenuCheckboxItem trail="Ctrl+2">Locked</MenuCheckboxItem>
          <MenuCheckboxItem defaultChecked>Grid</MenuCheckboxItem>
          <MenuCheckboxItem defaultChecked>Comments</MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem tone="danger" icon={<Trash2 />} trail="Del">
          Delete
        </MenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export function Icons() {
  return (
    <ContextMenu>
      <ContextMenuArea>
        <Card>
          <div className="grid h-16 w-40 place-items-center">
            <Text variant="description">Right-click here</Text>
          </div>
        </Card>
      </ContextMenuArea>
      <ContextMenuContent>
        <MenuItem icon={<Scissors />} trail="Ctrl+X">
          Cut
        </MenuItem>
        <MenuItem icon={<Copy />} trail="Ctrl+C">
          Copy
        </MenuItem>
        <MenuItem icon={<ClipboardPaste />} trail="Ctrl+V">
          Paste
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger" icon={<Trash2 />} trail="Del">
          Delete
        </MenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export function Words() {
  return (
    <ContextMenu>
      <ContextMenuArea>
        <Card>
          <div className="grid h-16 w-40 place-items-center">
            <Text variant="description">Right-click here</Text>
          </div>
        </Card>
      </ContextMenuArea>
      <ContextMenuContent>
        <MenuItem>Cut</MenuItem>
        <MenuItem>Copy</MenuItem>
        <MenuItem>Paste</MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">Delete</MenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export function Marks() {
  return (
    <ContextMenu>
      <ContextMenuArea>
        <Card>
          <div className="grid h-16 w-40 place-items-center">
            <Text variant="description">Right-click here</Text>
          </div>
        </Card>
      </ContextMenuArea>
      <ContextMenuContent>
        <MenuGroup>
          <MenuGroupLabel>Canvas</MenuGroupLabel>
          <MenuCheckboxItem defaultChecked>Rulers</MenuCheckboxItem>
          <MenuCheckboxItem>Grid</MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Units</MenuGroupLabel>
          <MenuRadioGroup defaultValue="px">
            <MenuRadioItem value="px">Pixels</MenuRadioItem>
            <MenuRadioItem value="mm">Millimeters</MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export function Rows() {
  const [chapter, setChapter] = useState('Winter')
  return (
    <div className="w-full max-w-48">
      <Nav aria-label="Chapters">
        {CHAPTERS.map((title) => (
          <ContextMenu key={title}>
            <ContextMenuArea>
              <NavItem href={`#${title}`} current={chapter === title} onClick={() => setChapter(title)}>
                {title}
              </NavItem>
            </ContextMenuArea>
            <ContextMenuContent>
              <MenuItem>{`Rename “${title}”`}</MenuItem>
              <MenuItem>Duplicate</MenuItem>
              <MenuSeparator />
              <MenuItem tone="danger">Delete</MenuItem>
            </ContextMenuContent>
          </ContextMenu>
        ))}
      </Nav>
    </div>
  )
}

export function WithButton() {
  return (
    <ContextMenu>
      <ContextMenuArea>
        <Card>
          <div className="flex w-48 items-center justify-between">
            <Text>cover.psd</Text>
            <Menu>
              <MenuTrigger variant="soft" aria-label="Actions for cover.psd" icon={<Ellipsis />} />
              <MenuContent>{FILE_ACTIONS}</MenuContent>
            </Menu>
          </div>
        </Card>
      </ContextMenuArea>
      <ContextMenuContent>{FILE_ACTIONS}</ContextMenuContent>
    </ContextMenu>
  )
}
