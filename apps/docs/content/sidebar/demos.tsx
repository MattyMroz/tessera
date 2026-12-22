'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Button } from '@mattymroz/tessera/button'
import { Heading } from '@mattymroz/tessera/heading'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger, type MenuSide } from '@mattymroz/tessera/menu'
import { Meter } from '@mattymroz/tessera/meter'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import { Sheet, SheetBody, SheetPopup, SheetTitle, SheetTrigger } from '@mattymroz/tessera/sheet'
import { Sidebar, SidebarBody, SidebarFold, SidebarFooter, SidebarHeader, SidebarWide, type SidebarVariant } from '@mattymroz/tessera/sidebar'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { Tree } from '@mattymroz/tessera/tree'
import Archive from 'lucide-react/icons/archive'
import BookOpen from 'lucide-react/icons/book-open'
import CalendarDays from 'lucide-react/icons/calendar-days'
import ChevronsUpDown from 'lucide-react/icons/chevrons-up-down'
import FilePen from 'lucide-react/icons/file-pen'
import FileText from 'lucide-react/icons/file-text'
import Files from 'lucide-react/icons/files'
import Folder from 'lucide-react/icons/folder'
import GitBranch from 'lucide-react/icons/git-branch'
import Inbox from 'lucide-react/icons/inbox'
import LogOut from 'lucide-react/icons/log-out'
import MenuIcon from 'lucide-react/icons/menu'
import MessageSquare from 'lucide-react/icons/message-square'
import Plus from 'lucide-react/icons/plus'
import Puzzle from 'lucide-react/icons/puzzle'
import Search from 'lucide-react/icons/search'
import Settings2 from 'lucide-react/icons/settings-2'
import Users from 'lucide-react/icons/users'
import { useState } from 'react'

const WORK = [
  { title: 'Inbox', icon: <Inbox />, count: 4 },
  { title: 'Drafts', icon: <FilePen />, count: 12 },
  { title: 'Calendar', icon: <CalendarDays /> },
  { title: 'Comments', icon: <MessageSquare />, count: 27 },
]
const SHELVES = [
  { title: 'Novels', icon: <BookOpen />, count: 38 },
  { title: 'Stories set by the sea', icon: <BookOpen />, count: 9 },
  { title: 'Archive', icon: <Archive /> },
]
const HOUSES = ['Night Press', 'Harbor Books', 'Small Hours']
const LETTERS = [
  { title: 'The night baker', text: 'Two corrections on page 4' },
  { title: 'Tram number nine', text: 'The cover is ready to look at' },
  { title: 'Low tide', text: 'Signed and sent to the printer' },
]
const AREAS = [
  { title: 'Files', icon: <Files /> },
  { title: 'Search', icon: <Search /> },
  { title: 'Changes', icon: <GitBranch /> },
  { title: 'Extensions', icon: <Puzzle /> },
]
const FILES = [
  {
    id: 'book',
    label: 'The night baker',
    icon: <Folder />,
    children: [
      { id: 'cover', label: 'Cover', icon: <FileText /> },
      { id: 'one', label: 'Chapter 1', icon: <FileText /> },
      { id: 'two', label: 'Chapter 2', icon: <FileText /> },
    ],
  },
  { id: 'notes', label: 'Notes', icon: <FileText /> },
]
const ROOMS = Array.from({ length: 40 }, (_, index) => `Chapter ${index + 1}`)

type Choice = { readonly page: string; readonly onPage: (page: string) => void }

function Pages({ page, onPage, name }: Choice & { readonly name: string }) {
  return (
    <Nav aria-label={name}>
      <NavGroup label="Work">
        {WORK.map(({ title, icon, count }) => (
          <NavItem key={title} href={`#${title}`} icon={icon} trail={count} current={page === title} onClick={() => onPage(title)}>
            {title}
          </NavItem>
        ))}
      </NavGroup>
      <NavGroup label="Shelves">
        {SHELVES.map(({ title, icon, count }) => (
          <NavItem key={title} href={`#${title}`} icon={icon} trail={count} current={page === title} onClick={() => onPage(title)}>
            {title}
          </NavItem>
        ))}
      </NavGroup>
    </Nav>
  )
}

function House({ side }: { readonly side: MenuSide }) {
  const [house, setHouse] = useState('Night Press')
  return (
    <Menu>
      <MenuTrigger
        icon={
          <Avatar size="xs" shape="square" alt="">
            {house.slice(0, 1)}
          </Avatar>
        }
        iconEnd={<ChevronsUpDown />}
      >
        {house}
      </MenuTrigger>
      <MenuContent side={side}>
        {HOUSES.map((name) => (
          <MenuItem key={name} onClick={() => setHouse(name)}>
            {name}
          </MenuItem>
        ))}
        <MenuSeparator />
        <MenuItem icon={<Plus />}>New house</MenuItem>
      </MenuContent>
    </Menu>
  )
}

function Account({ side }: { readonly side: MenuSide }) {
  return (
    <Menu>
      <MenuTrigger
        icon={
          <Avatar size="xs" alt="">
            M
          </Avatar>
        }
        iconEnd={<ChevronsUpDown />}
      >
        Mira Sand
      </MenuTrigger>
      <MenuContent side={side}>
        <MenuItem icon={<Settings2 />}>Settings</MenuItem>
        <MenuItem icon={<Users />}>People</MenuItem>
        <MenuSeparator />
        <MenuItem icon={<LogOut />}>Sign out</MenuItem>
      </MenuContent>
    </Menu>
  )
}

function Desk({ title }: { readonly title: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-card p-card">
      <Heading level={3}>{title}</Heading>
      <ItemList>
        {LETTERS.map((letter) => (
          <Item key={letter.title} href="#letter" title={letter.title} description={letter.text} />
        ))}
      </ItemList>
    </div>
  )
}

function Column({ variant }: { readonly variant: SidebarVariant }) {
  const [page, setPage] = useState('Inbox')
  return (
    <div className="flex h-96 w-full gap-group">
      <Sidebar aria-label={`Pages, ${variant}`} variant={variant}>
        <SidebarBody>
          <Nav aria-label={`Work, ${variant}`} variant={variant === 'sunken' ? 'raised' : 'active'}>
            {WORK.map(({ title, icon, count }) => (
              <NavItem key={title} href={`#${title}`} icon={icon} trail={count} current={page === title} onClick={() => setPage(title)}>
                {title}
              </NavItem>
            ))}
          </Nav>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFold foldLabel="Fold" unfoldLabel="Unfold" />
        </SidebarFooter>
      </Sidebar>
      <Text variant="description">{page}</Text>
    </div>
  )
}

export function Preview() {
  const [page, setPage] = useState('Inbox')
  const [folded, setFolded] = useState(false)
  return (
    <div className="flex h-120 w-full gap-group">
      <Sidebar aria-label="Night Press" shortcut="mod+b" folded={folded} onFoldedChange={setFolded}>
        <SidebarHeader>
          <House side={folded ? 'right' : 'bottom'} />
          <Button icon={<Search />} iconEnd={<Kbd size="sm" keys={['Ctrl', 'K']} />}>
            Search
          </Button>
        </SidebarHeader>
        <SidebarBody>
          <Pages name="Pages" page={page} onPage={setPage} />
        </SidebarBody>
        <SidebarFooter>
          <SidebarFold foldLabel="Fold the sidebar" unfoldLabel="Unfold the sidebar" iconEnd={<Kbd size="sm" keys={['Ctrl', 'B']} />} />
          <Account side={folded ? 'right' : 'top'} />
        </SidebarFooter>
      </Sidebar>
      <Desk title={page} />
    </div>
  )
}

export function Island() {
  return <Column variant="island" />
}

export function Flush() {
  return <Column variant="flush" />
}

export function Gray() {
  return <Column variant="sunken" />
}

export function IconsAndPanel() {
  const [area, setArea] = useState('Files')
  const [file, setFile] = useState('one')
  const [shut, setShut] = useState(false)
  const choose = (title: string) => {
    setShut(area === title && !shut)
    setArea(title)
  }
  return (
    <div className="flex h-96 w-full">
      <Sidebar aria-label="Areas" variant="flush" size="xl" folded>
        <SidebarBody>
          <Nav aria-label="Areas of the editor">
            {AREAS.map(({ title, icon }) => (
              <NavItem key={title} href={`#${title}`} icon={icon} current={!shut && area === title} onClick={() => choose(title)}>
                {title}
              </NavItem>
            ))}
          </Nav>
        </SidebarBody>
        <SidebarFooter>
          <Button icon={<Settings2 />}>Settings</Button>
        </SidebarFooter>
      </Sidebar>
      <Splitter variant="line">
        <SplitterPanel share={2} min={150} collapsible collapsed={shut} onCollapsedChange={setShut}>
          <div className="flex h-full flex-col gap-group p-group">
            <Text variant="label">{area}</Text>
            {area === 'Files' ? <Tree aria-label="Files" nodes={FILES} defaultExpanded={['book']} selected={file} onSelectedChange={setFile} /> : <Text variant="description">Nothing here yet.</Text>}
          </div>
        </SplitterPanel>
        <SplitterHandle aria-label="Width of the panel" />
        <SplitterPanel share={5}>
          <Desk title={area} />
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

export function LongList() {
  const [page, setPage] = useState('Chapter 1')
  return (
    <div className="flex h-96 w-full gap-group">
      <Sidebar aria-label="Low tide">
        <SidebarHeader>
          <Button variant="solid" icon={<Plus />}>
            New chapter
          </Button>
        </SidebarHeader>
        <SidebarBody>
          <Nav aria-label="Chapters">
            <NavGroup label="Chapters" count={ROOMS.length}>
              {ROOMS.map((title) => (
                <NavItem key={title} href={`#${title}`} icon={<FileText />} current={page === title} onClick={() => setPage(title)}>
                  {title}
                </NavItem>
              ))}
            </NavGroup>
          </Nav>
        </SidebarBody>
        <SidebarFooter>
          <SidebarWide>
            <Meter label="Storage" value={64} max={100} size="sm" />
          </SidebarWide>
          <SidebarFold foldLabel="Fold" unfoldLabel="Unfold" />
        </SidebarFooter>
      </Sidebar>
      <Desk title={page} />
    </div>
  )
}

export function Phone() {
  const [page, setPage] = useState('Inbox')
  const [open, setOpen] = useState(false)
  const go = (title: string) => {
    setPage(title)
    setOpen(false)
  }
  return (
    <div className="flex w-80 max-w-full flex-col gap-group">
      <div className="flex items-center gap-group">
        <Sheet side="left" open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label="Pages" icon={<MenuIcon />} />
          <SheetPopup>
            <SheetTitle>Night Press</SheetTitle>
            <SheetBody aria-label="All pages">
              <Pages name="Pages on a phone" page={page} onPage={go} />
            </SheetBody>
          </SheetPopup>
        </Sheet>
        <Heading level={4}>{page}</Heading>
      </div>
      <ItemList>
        {LETTERS.map((letter) => (
          <Item key={letter.title} href="#letter" title={letter.title} description={letter.text} />
        ))}
      </ItemList>
    </div>
  )
}
