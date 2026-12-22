'use client'

import { Button } from '@mattymroz/tessera/button'
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuContent,
  MenuSubmenuTrigger,
} from '@mattymroz/tessera/menu'
import { Menubar, MenubarMenu } from '@mattymroz/tessera/menubar'
import { Text } from '@mattymroz/tessera/text'
import BookOpen from 'lucide-react/icons/book-open'
import ChartColumn from 'lucide-react/icons/chart-column'
import ClipboardPaste from 'lucide-react/icons/clipboard-paste'
import Copy from 'lucide-react/icons/copy'
import Download from 'lucide-react/icons/download'
import FilePlus from 'lucide-react/icons/file-plus'
import FileText from 'lucide-react/icons/file-text'
import FolderOpen from 'lucide-react/icons/folder-open'
import History from 'lucide-react/icons/history'
import Image from 'lucide-react/icons/image'
import Keyboard from 'lucide-react/icons/keyboard'
import Link2 from 'lucide-react/icons/link-2'
import MessageSquare from 'lucide-react/icons/message-square'
import Minus from 'lucide-react/icons/minus'
import Newspaper from 'lucide-react/icons/newspaper'
import Printer from 'lucide-react/icons/printer'
import Redo2 from 'lucide-react/icons/redo-2'
import Replace from 'lucide-react/icons/replace'
import Save from 'lucide-react/icons/save'
import Scissors from 'lucide-react/icons/scissors'
import Search from 'lucide-react/icons/search'
import Table2 from 'lucide-react/icons/table-2'
import Trash2 from 'lucide-react/icons/trash-2'
import Undo2 from 'lucide-react/icons/undo-2'
import X from 'lucide-react/icons/x'
import ZoomIn from 'lucide-react/icons/zoom-in'
import ZoomOut from 'lucide-react/icons/zoom-out'

const WINDOW = { 'data-recipe': 'surface', 'data-level': 'raised', 'data-surface': '', 'data-inset': 'inset', 'data-content': 'controls' }
const MENUS = (
  <>
    <MenubarMenu label="File">
      <MenuItem icon={<FilePlus />} trail="Ctrl+N">
        New
      </MenuItem>
      <MenuItem icon={<FolderOpen />} trail="Ctrl+O">
        Open
      </MenuItem>
      <MenuItem icon={<Save />} trail="Ctrl+S">
        Save
      </MenuItem>
    </MenubarMenu>
    <MenubarMenu label="Edit">
      <MenuItem icon={<Scissors />} trail="Ctrl+X">
        Cut
      </MenuItem>
      <MenuItem icon={<Copy />} trail="Ctrl+C">
        Copy
      </MenuItem>
      <MenuItem icon={<ClipboardPaste />} trail="Ctrl+V">
        Paste
      </MenuItem>
    </MenubarMenu>
    <MenubarMenu label="View">
      <MenuCheckboxItem defaultChecked>Rulers</MenuCheckboxItem>
      <MenuCheckboxItem>Grid</MenuCheckboxItem>
    </MenubarMenu>
    <MenubarMenu label="Help">
      <MenuItem trail="F1">Shortcuts</MenuItem>
      <MenuItem>About</MenuItem>
    </MenubarMenu>
  </>
)

export function Preview() {
  return (
    <div {...WINDOW} className="h-64 w-full contain-inline-size">
      <div className="flex">
        <Menubar moreLabel="More menus">
          <MenubarMenu label="File">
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
                  </MenuSubmenuContent>
                </MenuSubmenu>
                <MenuSeparator />
                <MenuItem>Clear the list</MenuItem>
              </MenuSubmenuContent>
            </MenuSubmenu>
            <MenuSeparator />
            <MenuItem icon={<Save />} trail="Ctrl+S">
              Save
            </MenuItem>
            <MenuItem trail="Ctrl+Shift+S">Save as</MenuItem>
            <MenuItem disabled>Revert to saved</MenuItem>
            <MenuSeparator />
            <MenuSubmenu>
              <MenuSubmenuTrigger icon={<Download />}>Export</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuItem icon={<FileText />}>PDF</MenuItem>
                <MenuSubmenu>
                  <MenuSubmenuTrigger icon={<Image />}>Image</MenuSubmenuTrigger>
                  <MenuSubmenuContent>
                    <MenuItem>PNG</MenuItem>
                    <MenuItem>JPEG</MenuItem>
                    <MenuItem>WebP</MenuItem>
                  </MenuSubmenuContent>
                </MenuSubmenu>
              </MenuSubmenuContent>
            </MenuSubmenu>
            <MenuItem icon={<Printer />} trail="Ctrl+P">
              Print
            </MenuItem>
            <MenuSeparator />
            <MenuItem tone="danger" icon={<Trash2 />}>
              Delete the file
            </MenuItem>
          </MenubarMenu>
          <MenubarMenu label="Edit">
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
              </MenuSubmenuContent>
            </MenuSubmenu>
            <MenuItem trail="Ctrl+A">Select all</MenuItem>
            <MenuSeparator />
            <MenuItem icon={<Search />} trail="Ctrl+F">
              Find
            </MenuItem>
            <MenuItem icon={<Replace />} trail="Ctrl+H">
              Replace
            </MenuItem>
          </MenubarMenu>
          <MenubarMenu label="View">
            <MenuGroup>
              <MenuGroupLabel>Show</MenuGroupLabel>
              <MenuCheckboxItem defaultChecked trail="Ctrl+R">
                Rulers
              </MenuCheckboxItem>
              <MenuCheckboxItem trail="Ctrl+G">Grid</MenuCheckboxItem>
              <MenuCheckboxItem defaultChecked>Comments</MenuCheckboxItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuGroupLabel>Page</MenuGroupLabel>
              <MenuRadioGroup defaultValue="fit">
                <MenuRadioItem value="fit">Fit to window</MenuRadioItem>
                <MenuRadioItem value="width">Fit to width</MenuRadioItem>
                <MenuRadioItem value="full">Actual size</MenuRadioItem>
              </MenuRadioGroup>
            </MenuGroup>
            <MenuSeparator />
            <MenuItem icon={<ZoomIn />} trail="Ctrl++">
              Zoom in
            </MenuItem>
            <MenuItem icon={<ZoomOut />} trail="Ctrl+-">
              Zoom out
            </MenuItem>
          </MenubarMenu>
          <MenubarMenu label="Insert">
            <MenuItem icon={<Image />}>Image</MenuItem>
            <MenuItem icon={<Table2 />}>Table</MenuItem>
            <MenuItem icon={<Link2 />} trail="Ctrl+K">
              Link
            </MenuItem>
            <MenuItem icon={<MessageSquare />} trail="Ctrl+Alt+M">
              Comment
            </MenuItem>
            <MenuSubmenu>
              <MenuSubmenuTrigger icon={<ChartColumn />}>Chart</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuItem>Columns</MenuItem>
                <MenuItem>Line</MenuItem>
                <MenuItem>Pie</MenuItem>
              </MenuSubmenuContent>
            </MenuSubmenu>
            <MenuSeparator />
            <MenuItem>Page break</MenuItem>
          </MenubarMenu>
          <MenubarMenu label="Format">
            <MenuCheckboxItem defaultChecked trail="Ctrl+B">
              Bold
            </MenuCheckboxItem>
            <MenuCheckboxItem trail="Ctrl+I">Italic</MenuCheckboxItem>
            <MenuCheckboxItem trail="Ctrl+U">Underline</MenuCheckboxItem>
            <MenuSeparator />
            <MenuSubmenu>
              <MenuSubmenuTrigger>Align</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuRadioGroup defaultValue="left">
                  <MenuRadioItem value="left">Left</MenuRadioItem>
                  <MenuRadioItem value="center">Center</MenuRadioItem>
                  <MenuRadioItem value="right">Right</MenuRadioItem>
                </MenuRadioGroup>
              </MenuSubmenuContent>
            </MenuSubmenu>
            <MenuSubmenu>
              <MenuSubmenuTrigger>Size of text</MenuSubmenuTrigger>
              <MenuSubmenuContent>
                <MenuItem trail="Ctrl+Shift+.">Larger</MenuItem>
                <MenuItem trail="Ctrl+Shift+,">Smaller</MenuItem>
              </MenuSubmenuContent>
            </MenuSubmenu>
            <MenuSeparator />
            <MenuItem>Clear the format</MenuItem>
          </MenubarMenu>
          <MenubarMenu label="Window">
            <MenuItem icon={<Minus />} trail="Ctrl+M">
              Minimize
            </MenuItem>
            <MenuItem>New window</MenuItem>
            <MenuSeparator />
            <MenuCheckboxItem defaultChecked>Side panel</MenuCheckboxItem>
            <MenuCheckboxItem trail="F11">Full screen</MenuCheckboxItem>
          </MenubarMenu>
          <MenubarMenu label="Help">
            <MenuItem icon={<Keyboard />} trail="F1">
              Shortcuts
            </MenuItem>
            <MenuItem icon={<BookOpen />}>Guide</MenuItem>
            <MenuItem icon={<Newspaper />}>What is new</MenuItem>
            <MenuSeparator />
            <MenuItem>About</MenuItem>
          </MenubarMenu>
        </Menubar>
      </div>
    </div>
  )
}

export function Neutral() {
  return (
    <div {...WINDOW} className="flex h-28 w-72 max-w-full items-start">
      <Menubar moreLabel="More menus">{MENUS}</Menubar>
    </div>
  )
}

export function Accent() {
  return (
    <div {...WINDOW} className="flex h-28 w-72 max-w-full items-start">
      <Menubar variant="accent" moreLabel="More menus">
        {MENUS}
      </Menubar>
    </div>
  )
}

export function Small() {
  return (
    <div {...WINDOW} data-size="sm" className="flex h-28 w-72 max-w-full items-start">
      <Menubar moreLabel="More menus">{MENUS}</Menubar>
    </div>
  )
}

export function TitleBar() {
  return (
    <div {...WINDOW} className="h-32 w-120 max-w-full">
      <div className="flex items-center gap-group">
        <Menubar moreLabel="More menus">{MENUS}</Menubar>
        <Text variant="description">winter.tess</Text>
        <div className="flex gap-inset">
          <Button aria-label="Minimize" icon={<Minus />} />
          <Button aria-label="Close" icon={<X />} />
        </div>
      </div>
    </div>
  )
}

export function Narrow() {
  return (
    <div {...WINDOW} className="flex h-32 w-44 items-start">
      <Menubar moreLabel="More menus">{MENUS}</Menubar>
    </div>
  )
}
