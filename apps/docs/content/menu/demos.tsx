'use client'

import { Card } from '@mattymroz/tessera/card'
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
import { Text } from '@mattymroz/tessera/text'
import ChevronDown from 'lucide-react/icons/chevron-down'
import ChevronsUpDown from 'lucide-react/icons/chevrons-up-down'
import CircleUser from 'lucide-react/icons/circle-user'
import Copy from 'lucide-react/icons/copy'
import Download from 'lucide-react/icons/download'
import Ellipsis from 'lucide-react/icons/ellipsis'
import FilePlus from 'lucide-react/icons/file-plus'
import FileText from 'lucide-react/icons/file-text'
import Film from 'lucide-react/icons/film'
import FolderOpen from 'lucide-react/icons/folder-open'
import History from 'lucide-react/icons/history'
import Image from 'lucide-react/icons/image'
import Link2 from 'lucide-react/icons/link-2'
import Mail from 'lucide-react/icons/mail'
import Pencil from 'lucide-react/icons/pencil'
import Printer from 'lucide-react/icons/printer'
import Settings2 from 'lucide-react/icons/settings-2'
import Share2 from 'lucide-react/icons/share-2'
import Trash2 from 'lucide-react/icons/trash-2'
import Undo2 from 'lucide-react/icons/undo-2'
import UserPlus from 'lucide-react/icons/user-plus'
import ZoomIn from 'lucide-react/icons/zoom-in'
import { useState } from 'react'

const FILES = ['cover.psd', 'chapter-01.pdf', 'notes.md']

export function Preview() {
  return (
    <Menu>
      <MenuTrigger variant="raised" iconEnd={<ChevronDown />}>
        Project
      </MenuTrigger>
      <MenuContent>
        <MenuItem icon={<FilePlus />} trail="Ctrl+N">
          New
        </MenuItem>
        <MenuItem icon={<FolderOpen />} trail="Ctrl+O">
          Open
        </MenuItem>
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<History />}>Open recent</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem>winter.tess</MenuItem>
            <MenuItem>the-letter.tess</MenuItem>
            <MenuItem>the-road-home.tess</MenuItem>
            <MenuSubmenu>
              <MenuSubmenuTrigger>Last month</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuItem>autumn.tess</MenuItem>
                <MenuItem>sketches.tess</MenuItem>
                <MenuItem>cover-ideas.tess</MenuItem>
                <MenuSubmenu>
                  <MenuSubmenuTrigger>Older</MenuSubmenuTrigger>
                  <MenuSubmenuContent>
                    <MenuItem>first-draft.tess</MenuItem>
                    <MenuItem>untitled.tess</MenuItem>
                  </MenuSubmenuContent>
                </MenuSubmenu>
              </MenuSubmenuContent>
            </MenuSubmenu>
            <MenuSeparator />
            <MenuItem>Clear the list</MenuItem>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuItem icon={<Copy />} trail="Ctrl+D">
          Duplicate
        </MenuItem>
        <MenuItem icon={<Pencil />} trail="F2">
          Rename
        </MenuItem>
        <MenuItem icon={<Undo2 />} disabled>
          Revert to saved
        </MenuItem>
        <MenuSeparator />
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<Download />}>Export</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem icon={<FileText />} trail="Ctrl+E">
              PDF
            </MenuItem>
            <MenuSubmenu>
              <MenuSubmenuTrigger icon={<Image />}>Image</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuItem>PNG</MenuItem>
                <MenuItem>JPEG</MenuItem>
                <MenuItem>WebP</MenuItem>
                <MenuSeparator />
                <MenuSubmenu>
                  <MenuSubmenuTrigger>Size</MenuSubmenuTrigger>
                  <MenuSubmenuContent>
                    <MenuRadioGroup defaultValue="2">
                      <MenuRadioItem value="1">As drawn</MenuRadioItem>
                      <MenuRadioItem value="2">Twice as large</MenuRadioItem>
                      <MenuRadioItem value="4">Four times as large</MenuRadioItem>
                    </MenuRadioGroup>
                  </MenuSubmenuContent>
                </MenuSubmenu>
              </MenuSubmenuContent>
            </MenuSubmenu>
            <MenuItem icon={<Film />} disabled>
              Video
            </MenuItem>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<Share2 />}>Share</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem icon={<Link2 />} trail="Ctrl+L">
              Copy link
            </MenuItem>
            <MenuItem icon={<Mail />}>Send by email</MenuItem>
            <MenuItem icon={<UserPlus />}>Invite people</MenuItem>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuItem icon={<Printer />} trail="Ctrl+P">
          Print
        </MenuItem>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Show</MenuGroupLabel>
          <MenuCheckboxItem defaultChecked trail="Ctrl+R">
            Rulers
          </MenuCheckboxItem>
          <MenuCheckboxItem trail="Ctrl+G">Grid</MenuCheckboxItem>
          <MenuCheckboxItem defaultChecked>Comments</MenuCheckboxItem>
        </MenuGroup>
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<ZoomIn />}>Zoom</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuRadioGroup defaultValue="fit">
              <MenuRadioItem value="fit">Fit to window</MenuRadioItem>
              <MenuRadioItem value="width">Fit to width</MenuRadioItem>
              <MenuRadioItem value="full">Actual size</MenuRadioItem>
            </MenuRadioGroup>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSeparator />
        <MenuItem icon={<Settings2 />} trail="Ctrl+,">
          Settings
        </MenuItem>
        <MenuItem tone="danger" icon={<Trash2 />} trail="Del">
          Delete project
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

export function Icons() {
  return (
    <Menu>
      <MenuTrigger variant="raised" iconEnd={<ChevronDown />}>
        Project
      </MenuTrigger>
      <MenuContent>
        <MenuItem icon={<FolderOpen />} trail="Ctrl+O">
          Open
        </MenuItem>
        <MenuItem icon={<Pencil />} trail="F2">
          Rename
        </MenuItem>
        <MenuItem icon={<Copy />} trail="Ctrl+D">
          Duplicate
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger" icon={<Trash2 />} trail="Del">
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

export function Words() {
  return (
    <Menu>
      <MenuTrigger variant="raised" iconEnd={<ChevronDown />}>
        Project
      </MenuTrigger>
      <MenuContent>
        <MenuItem>Open</MenuItem>
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">Delete</MenuItem>
      </MenuContent>
    </Menu>
  )
}

export function Marks() {
  return (
    <Menu>
      <MenuTrigger variant="raised" iconEnd={<ChevronDown />}>
        View
      </MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuGroupLabel>Show</MenuGroupLabel>
          <MenuCheckboxItem defaultChecked>Rulers</MenuCheckboxItem>
          <MenuCheckboxItem defaultChecked>Comments</MenuCheckboxItem>
          <MenuCheckboxItem>Grid</MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Page</MenuGroupLabel>
          <MenuRadioGroup defaultValue="fit">
            <MenuRadioItem value="fit">Fit to window</MenuRadioItem>
            <MenuRadioItem value="full">Actual size</MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
      </MenuContent>
    </Menu>
  )
}

export function Submenus() {
  return (
    <Menu>
      <MenuTrigger variant="soft">Share</MenuTrigger>
      <MenuContent>
        <MenuItem>Copy link</MenuItem>
        <MenuSubmenu>
          <MenuSubmenuTrigger>Send to</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem>Ada</MenuItem>
            <MenuItem>Grace</MenuItem>
            <MenuItem>Everyone in the team</MenuItem>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSubmenu>
          <MenuSubmenuTrigger>Export</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem>PDF</MenuItem>
            <MenuSubmenu>
              <MenuSubmenuTrigger>Image</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuItem>PNG</MenuItem>
                <MenuItem>WebP</MenuItem>
              </MenuSubmenuContent>
            </MenuSubmenu>
          </MenuSubmenuContent>
        </MenuSubmenu>
      </MenuContent>
    </Menu>
  )
}

export function RowActions() {
  return (
    <Card>
      {FILES.map((name) => (
        <div key={name} className="flex w-48 items-center justify-between">
          <Text>{name}</Text>
          <Menu>
            <MenuTrigger variant="soft" aria-label={`Actions for ${name}`} icon={<Ellipsis />} />
            <MenuContent>
              <MenuItem>Rename</MenuItem>
              <MenuItem>Download</MenuItem>
              <MenuItem tone="danger">Delete</MenuItem>
            </MenuContent>
          </Menu>
        </div>
      ))}
    </Card>
  )
}

export function Sort() {
  const [order, setOrder] = useState('name')
  return (
    <div className="grid w-44">
      <Menu>
        <MenuTrigger variant="outline" iconEnd={<ChevronDown />}>
          {`Sort by ${order}`}
        </MenuTrigger>
        <MenuContent width="trigger">
          <MenuRadioGroup value={order} onValueChange={setOrder}>
            <MenuRadioItem value="name">Name</MenuRadioItem>
            <MenuRadioItem value="last change">Last change</MenuRadioItem>
            <MenuRadioItem value="size">Size</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
    </div>
  )
}

export function Account() {
  return (
    <Menu>
      <MenuTrigger variant="soft" icon={<CircleUser />} iconEnd={<ChevronsUpDown />}>
        ada@example.com
      </MenuTrigger>
      <MenuContent width="trigger">
        <MenuItem>Profile</MenuItem>
        <MenuItem>Settings</MenuItem>
        <MenuSeparator />
        <MenuItem>Log out</MenuItem>
      </MenuContent>
    </Menu>
  )
}
