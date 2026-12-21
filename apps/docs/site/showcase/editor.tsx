import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { EmptyState } from '@mattymroz/tessera/empty-state'
import { MenuCheckboxItem, MenuItem, MenuSeparator, MenuSubmenu, MenuSubmenuContent, MenuSubmenuTrigger } from '@mattymroz/tessera/menu'
import { Menubar, MenubarMenu } from '@mattymroz/tessera/menubar'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Skeleton, SkeletonBlock } from '@mattymroz/tessera/skeleton'
import { Spinner } from '@mattymroz/tessera/spinner'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { Tree } from '@mattymroz/tessera/tree'
import FileText from 'lucide-react/icons/file-text'
import Folder from 'lucide-react/icons/folder'
import FolderOpen from 'lucide-react/icons/folder-open'
import Image from 'lucide-react/icons/image'
import MessageSquare from 'lucide-react/icons/message-square'
import { Canvas } from './canvas'
import { ShapeFields } from './shape'

const PAGES = Array.from({ length: 12 }, (_, index) => ({ id: `page-${index + 1}`, label: `Page ${index + 1}`, icon: <Image /> }))

const FILES = [
  { id: 'pages', label: 'Pages', trail: PAGES.length, icon: <Folder />, openIcon: <FolderOpen />, children: PAGES },
  {
    id: 'scripts',
    label: 'Scripts',
    trail: 2,
    icon: <Folder />,
    openIcon: <FolderOpen />,
    children: [
      { id: 'japanese', label: 'Japanese', icon: <FileText /> },
      { id: 'polish', label: 'Polish', icon: <FileText /> },
    ],
  },
]

function Menus() {
  return (
    <Menubar moreLabel="More menus">
      <MenubarMenu label="File">
        <MenuItem trail="Ctrl+N">New chapter</MenuItem>
        <MenuItem trail="Ctrl+O">Open</MenuItem>
        <MenuSubmenu>
          <MenuSubmenuTrigger>Export</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            <MenuItem>PDF</MenuItem>
            <MenuItem>Images</MenuItem>
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSeparator />
        <MenuItem tone="danger">Delete the chapter</MenuItem>
      </MenubarMenu>
      <MenubarMenu label="Edit">
        <MenuItem trail="Ctrl+Z">Undo</MenuItem>
        <MenuItem trail="Ctrl+Y">Redo</MenuItem>
      </MenubarMenu>
      <MenubarMenu label="View">
        <MenuCheckboxItem defaultChecked>Files</MenuCheckboxItem>
        <MenuCheckboxItem defaultChecked>Properties</MenuCheckboxItem>
      </MenubarMenu>
    </Menubar>
  )
}

function Page() {
  return (
    <div data-recipe="surface" data-level="raised" data-surface="" data-inset="card" className="flex h-full flex-col gap-card">
      <Canvas />
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <Skeleton loading>
          <SkeletonBlock>
            <div className="h-72 w-48" />
          </SkeletonBlock>
        </Skeleton>
      </div>
      <div className="flex items-center justify-center gap-inset">
        <Spinner aria-hidden />
        <Text variant="description">Loading page 3</Text>
      </div>
    </div>
  )
}

export function Editor() {
  return (
    <div data-recipe="surface" data-level="sunken" data-surface="" data-inset="group" className="hidden flex-col gap-group md:flex">
      <div className="flex items-center gap-group">
        <Menus />
        <ToggleGroup aria-label="Shown text" size="sm" defaultValue="translated">
          <ToggleGroupItem value="original">Original</ToggleGroupItem>
          <ToggleGroupItem value="translated">Translated</ToggleGroupItem>
        </ToggleGroup>
        <Button variant="solid">Export</Button>
      </div>
      <div className="h-120">
        <Splitter>
          <SplitterPanel share={2} min={160} collapsible>
            <Card>
              <CardHeader level={2} title="Chapter 12" />
              <ScrollArea aria-label="Files">
                <Tree aria-label="Files" nodes={FILES} defaultExpanded={['pages']} defaultSelected="page-3" />
              </ScrollArea>
            </Card>
          </SplitterPanel>
          <SplitterHandle aria-label="Files" />
          <SplitterPanel share={5} min={360}>
            <Page />
          </SplitterPanel>
          <SplitterHandle aria-label="Properties" />
          <SplitterPanel share={2} min={232} collapsible>
            <Card>
              <CardHeader level={2} title="Speech bubble" />
              <ShapeFields />
              <EmptyState variant="plain" level={3} icon={<MessageSquare />} title="No comments" description="Pick a place on the page and write the first one." />
            </Card>
          </SplitterPanel>
        </Splitter>
      </div>
    </div>
  )
}
