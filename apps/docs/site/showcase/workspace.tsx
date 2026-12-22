'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { ChipGroup } from '@mattymroz/tessera/chip-group'
import { CycleButton, type CycleMode } from '@mattymroz/tessera/cycle-button'
import { DurationField } from '@mattymroz/tessera/duration-field'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Heading } from '@mattymroz/tessera/heading'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { Item } from '@mattymroz/tessera/item'
import { LinkField } from '@mattymroz/tessera/link-field'
import { Listbox } from '@mattymroz/tessera/listbox'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@mattymroz/tessera/menu'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import { PasswordField } from '@mattymroz/tessera/password-field'
import { SearchField } from '@mattymroz/tessera/search-field'
import { SelectionBar } from '@mattymroz/tessera/selection-bar'
import { ShortcutField } from '@mattymroz/tessera/shortcut-field'
import { Sidebar, SidebarBody, SidebarFold, SidebarFooter, SidebarHeader } from '@mattymroz/tessera/sidebar'
import { SortableList, type SortableLabels } from '@mattymroz/tessera/sortable-list'
import { Spinner } from '@mattymroz/tessera/spinner'
import { Text } from '@mattymroz/tessera/text'
import { ToolbarButton } from '@mattymroz/tessera/toolbar'
import Archive from 'lucide-react/icons/archive'
import ArrowDownAZ from 'lucide-react/icons/arrow-down-a-z'
import BookOpen from 'lucide-react/icons/book-open'
import ChevronsUpDown from 'lucide-react/icons/chevrons-up-down'
import Clock from 'lucide-react/icons/clock'
import FilePen from 'lucide-react/icons/file-pen'
import Inbox from 'lucide-react/icons/inbox'
import LogOut from 'lucide-react/icons/log-out'
import Plus from 'lucide-react/icons/plus'
import Ruler from 'lucide-react/icons/ruler'
import Settings2 from 'lucide-react/icons/settings-2'
import Star from 'lucide-react/icons/star'
import Trash2 from 'lucide-react/icons/trash-2'
import { useState } from 'react'

// ── Samples ───────────────────────────────────────────────────────────────────

const DESK = [
  { title: 'Inbox', icon: <Inbox />, count: 4 },
  { title: 'Drafts', icon: <FilePen />, count: 12 },
  { title: 'Marked', icon: <Star />, count: undefined },
]
const SHELVES = [
  { title: 'Winter reading', icon: <BookOpen />, count: 9 },
  { title: 'Archive', icon: <Archive />, count: 128 },
]
const ORDERS = [
  { value: 'new', label: 'Newest', icon: <Clock /> },
  { value: 'title', label: 'By title', icon: <ArrowDownAZ /> },
  { value: 'length', label: 'By length', icon: <Ruler /> },
] as const satisfies readonly CycleMode[]
const KINDS = [
  { value: 'novel', label: 'Novels' },
  { value: 'poem', label: 'Poems' },
  { value: 'comic', label: 'Comics' },
]
const BOOKS = [
  { value: 'baker', label: 'The night baker', kind: 'novel', pages: 212 },
  { value: 'tram', label: 'Tram number nine', kind: 'comic', pages: 96 },
  { value: 'tide', label: 'Low tide', kind: 'novel', pages: 304 },
  { value: 'window', label: 'A window on the third floor', kind: 'poem', pages: 48 },
  { value: 'stop', label: 'The last stop', kind: 'comic', pages: 120 },
  { value: 'salt', label: 'Salt and paper', kind: 'poem', pages: 64 },
  { value: 'north', label: 'North of the harbor', kind: 'novel', pages: 388 },
  { value: 'lamp', label: 'The lamp keeper', kind: 'novel', pages: 176 },
  { value: 'rain', label: 'Rain in four parts', kind: 'poem', pages: 72 },
]
type Book = (typeof BOOKS)[number]

const SORTS: Readonly<Record<string, (first: Book, second: Book) => number>> = {
  new: () => 0,
  title: (first, second) => first.label.localeCompare(second.label),
  length: (first, second) => first.pages - second.pages,
}
const NEXT = [
  { id: 'tide', name: 'Low tide', pages: 304 },
  { id: 'tram', name: 'Tram number nine', pages: 96 },
  { id: 'rain', name: 'Rain in four parts', pages: 72 },
]
const ORDER_LABELS: SortableLabels = {
  handle: (name) => `Move ${name}`,
  hint: 'Space lifts the row, the arrows move it, Space puts it down, Escape takes it back.',
  lifted: (name, place, count) => `${name} lifted, place ${place} of ${count}.`,
  moved: (name, place, count) => `${name}, place ${place} of ${count}.`,
  dropped: (name, place, count) => `${name} put down, place ${place} of ${count}.`,
  cancelled: (name, place) => `${name} is back in place ${place}.`,
}
const LINK_LABELS = {
  paste: 'Paste',
  confirm: 'Add the link',
  wrong: 'Write an address of a page.',
  open: 'opens in a new tab',
  copy: 'Copy the address',
  copied: 'Copied',
  notCopied: 'Not copied',
  remove: 'Remove the link',
}
const PAUSE = 90
const booksOf = (count: number): string => (count === 1 ? '1 book' : `${count} books`)

// ── Panels ────────────────────────────────────────────────────────────────────

function Column() {
  const [page, setPage] = useState('Winter reading')
  const [folded, setFolded] = useState(false)
  const rows = (items: typeof DESK) =>
    items.map(({ title, icon, count }) => (
      <NavItem
        key={title}
        href={`#${title}`}
        icon={icon}
        trail={count}
        current={page === title}
        onClick={(event) => {
          event.preventDefault()
          setPage(title)
        }}
      >
        {title}
      </NavItem>
    ))
  return (
    <Sidebar aria-label="Night Press" folded={folded} onFoldedChange={setFolded}>
      <SidebarHeader>
        <Button variant="solid" icon={<Plus />}>
          New book
        </Button>
      </SidebarHeader>
      <SidebarBody>
        <Nav aria-label="Night Press pages">
          <NavGroup label="Desk">{rows(DESK)}</NavGroup>
          <NavGroup label="Shelves">{rows(SHELVES)}</NavGroup>
        </Nav>
      </SidebarBody>
      <SidebarFooter>
        <SidebarFold foldLabel="Fold" unfoldLabel="Unfold" />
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
          <MenuContent side={folded ? 'right' : 'top'}>
            <MenuItem icon={<Settings2 />}>Settings</MenuItem>
            <MenuSeparator />
            <MenuItem icon={<LogOut />}>Sign out</MenuItem>
          </MenuContent>
        </Menu>
      </SidebarFooter>
    </Sidebar>
  )
}

function Shelf() {
  const [query, setQuery] = useState('')
  const [kinds, setKinds] = useState<readonly string[]>([])
  const [order, setOrder] = useState('new')
  const [chosen, setChosen] = useState(['tram', 'tide'])
  const words = query.trim().toLowerCase()
  const shown = BOOKS.filter(({ label, kind }) => label.toLowerCase().includes(words) && (kinds.length === 0 || kinds.includes(kind)))
    .toSorted(SORTS[order])
    .map(({ value, label, pages }) => ({ value, label, trail: pages }))
  return (
    <Card>
      <div className="flex items-center justify-between gap-group">
        <Heading level={3}>
          <InlineEdit aria-label="Name of the shelf" placeholder="A name" required defaultValue="Winter reading" />
        </Heading>
        <CycleButton aria-label="Order" modes={ORDERS} value={order} onValueChange={setOrder} />
      </div>
      <SearchField aria-label="Find a book" placeholder="Find a book" clearLabel="Clear the search" value={query} onValueChange={setQuery} />
      <ChipGroup aria-label="Kinds" options={KINDS} value={kinds} onValueChange={setKinds} />
      <Listbox aria-label="Books" multiple="toggle" mark="check" options={shown} value={chosen} onValueChange={setChosen} maxHeight={272} empty="No such book" />
      <SelectionBar
        aria-label="Chosen books"
        count={chosen.length}
        total={BOOKS.length}
        label={booksOf}
        clearLabel="Clear the choice"
        onClear={() => setChosen([])}
        rest={<Text variant="description">{booksOf(BOOKS.length)}</Text>}
      >
        <ToolbarButton label="Mark" icon={<Star />} />
        <ToolbarButton label="Archive" icon={<Archive />} />
        <ToolbarButton label="Delete" icon={<Trash2 />} />
      </SelectionBar>
    </Card>
  )
}

function Voice() {
  return (
    <Card>
      <CardHeader level={3} title="Reading aloud" description="The voice of every book on this shelf" />
      <Field>
        <FieldLabel>Key of the voice</FieldLabel>
        <PasswordField showLabel="Show the key" capsLockLabel="Caps Lock is on" autoComplete="off" defaultValue="green-lamp-42" />
      </Field>
      <Field>
        <FieldLabel>Next page</FieldLabel>
        <ShortcutField placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" defaultValue="pagedown" />
      </Field>
      <Field>
        <FieldLabel>Pause after a chapter</FieldLabel>
        <DurationField locale="en" units={['minute', 'second']} defaultValue={PAUSE} />
      </Field>
      <Field>
        <FieldLabel>Shared as</FieldLabel>
        <LinkField labels={LINK_LABELS} placeholder="Paste or type a link" defaultValue="https://night.example/winter" />
      </Field>
      <Text variant="description">
        <span className="flex items-center gap-inset">
          <Spinner size="md" aria-hidden />
          Preparing chapter 13
        </span>
      </Text>
    </Card>
  )
}

function UpNext() {
  const [books, setBooks] = useState(NEXT)
  return (
    <Card>
      <CardHeader level={3} title="Up next" />
      <SortableList aria-label="Up next" items={books} onItemsChange={setBooks} labels={ORDER_LABELS}>
        {({ name, pages }) => <Item title={name} trail={pages} />}
      </SortableList>
    </Card>
  )
}

// ── Workspace ─────────────────────────────────────────────────────────────────

export function Workspace() {
  return (
    <div data-recipe="surface" data-level="sunken" data-variant="stage" data-surface="" data-inset="group" className="hidden md:block">
      <div className="flex h-118 w-full items-stretch gap-group">
        <Column />
        <div className="grid min-w-0 flex-1 grid-cols-1 items-start gap-group xl:grid-cols-[3fr_2fr]">
          <Shelf />
          <div className="hidden min-w-0 flex-col gap-group xl:flex">
            <Voice />
            <UpNext />
          </div>
        </div>
      </div>
    </div>
  )
}
