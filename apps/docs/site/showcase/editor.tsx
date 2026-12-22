import { Alert } from '@mattymroz/tessera/alert'
import { confirm } from '@mattymroz/tessera/alert-dialog'
import { Button } from '@mattymroz/tessera/button'
import { ContextMenu, ContextMenuArea, ContextMenuContent } from '@mattymroz/tessera/context-menu'
import { EmptyState } from '@mattymroz/tessera/empty-state'
import { Heading } from '@mattymroz/tessera/heading'
import { MenuCheckboxItem, MenuItem, MenuSeparator, MenuSubmenu, MenuSubmenuContent, MenuSubmenuTrigger } from '@mattymroz/tessera/menu'
import { Menubar, MenubarMenu } from '@mattymroz/tessera/menubar'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Skeleton, SkeletonBlock } from '@mattymroz/tessera/skeleton'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { Tree } from '@mattymroz/tessera/tree'
import FileText from 'lucide-react/icons/file-text'
import Folder from 'lucide-react/icons/folder'
import FolderOpen from 'lucide-react/icons/folder-open'
import Image from 'lucide-react/icons/image'
import MessageSquare from 'lucide-react/icons/message-square'
import TriangleAlert from 'lucide-react/icons/triangle-alert'
import type { ReactNode } from 'react'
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

function askToDelete() {
  void confirm({
    title: 'Delete chapter 12?',
    description: 'All 12 pages and their translations are gone for good.',
    tone: 'danger',
    confirmLabel: 'Delete',
    cancelLabel: 'Keep it',
  })
}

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
        <MenuItem tone="danger" onClick={askToDelete}>
          Delete the chapter
        </MenuItem>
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

function Panel({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section aria-label={title} className="flex h-full min-h-0 flex-col gap-card-small p-group">
      <Heading level={3}>{title}</Heading>
      {children}
    </section>
  )
}

function Page() {
  return (
    <div data-recipe="surface" data-level="sunken" data-variant="stage" data-surface="" data-inset="card" className="flex h-full flex-col gap-card">
      <Canvas />
      <ContextMenu>
        <ContextMenuArea>
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <Skeleton loading>
              <SkeletonBlock>
                <div className="h-72 w-48" />
              </SkeletonBlock>
            </Skeleton>
          </div>
        </ContextMenuArea>
        <ContextMenuContent>
          <MenuItem trail="Ctrl+C">Copy the page</MenuItem>
          <MenuItem trail="Ctrl+E">Export the page</MenuItem>
          <MenuSubmenu>
            <MenuSubmenuTrigger>Move to</MenuSubmenuTrigger>
            <MenuSubmenuContent>
              <MenuItem>The first place</MenuItem>
              <MenuItem>The last place</MenuItem>
              <MenuItem>Another chapter</MenuItem>
            </MenuSubmenuContent>
          </MenuSubmenu>
          <MenuSeparator />
          <MenuItem tone="danger">Delete the page</MenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <div className="flex justify-center">
        <Text variant="description">Page 3 of 12</Text>
      </div>
    </div>
  )
}

export function Editor() {
  return (
    <div data-recipe="surface" data-level="raised" data-surface="" data-inset="group" className="hidden flex-col gap-group md:flex">
      <div className="flex items-center gap-group">
        <div className="-ml-1.5 flex min-w-0 flex-1">
          <Menus />
        </div>
        <ToggleGroup aria-label="Shown text" size="sm" defaultValue="translated">
          <ToggleGroupItem value="original">Original</ToggleGroupItem>
          <ToggleGroupItem value="translated">Translated</ToggleGroupItem>
        </ToggleGroup>
        <Button variant="soft">Export</Button>
      </div>
      <div className="h-120">
        <Splitter>
          <SplitterPanel share={2} min={160} collapsible>
            <Panel title="Chapter 12">
              <ScrollArea aria-label="Files">
                <Tree aria-label="Files" nodes={FILES} defaultExpanded={['pages']} defaultSelected="page-3" />
              </ScrollArea>
            </Panel>
          </SplitterPanel>
          <SplitterHandle aria-label="Files" />
          <SplitterPanel share={5} min={360}>
            <Page />
          </SplitterPanel>
          <SplitterHandle aria-label="Properties" />
          <SplitterPanel share={2} min={232} collapsible>
            <Panel title="Speech bubble">
              <ShapeFields />
              <Alert role="note" tone="warning" icon={<TriangleAlert />} title="The text is too long">
                Two words leave the bubble.
              </Alert>
              <EmptyState variant="plain" level={4} icon={<MessageSquare />} title="No comments" description="Pick a place on the page and write the first one." />
            </Panel>
          </SplitterPanel>
        </Splitter>
      </div>
    </div>
  )
}
