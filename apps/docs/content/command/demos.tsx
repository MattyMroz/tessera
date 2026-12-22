'use client'

import { Button } from '@mattymroz/tessera/button'
import { useShortcut } from '@mattymroz/tessera/shortcut-field'
import { Command, CommandDialog, CommandHint, type CommandGroup, type CommandOption } from '@mattymroz/tessera/command'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Text } from '@mattymroz/tessera/text'
import BookOpen from 'lucide-react/icons/book-open'
import Brush from 'lucide-react/icons/brush'
import Copy from 'lucide-react/icons/copy'
import Eraser from 'lucide-react/icons/eraser'
import FileImage from 'lucide-react/icons/file-image'
import FileText from 'lucide-react/icons/file-text'
import Film from 'lucide-react/icons/film'
import Grid2x2 from 'lucide-react/icons/grid-2x2'
import Languages from 'lucide-react/icons/languages'
import Moon from 'lucide-react/icons/moon'
import Plus from 'lucide-react/icons/plus'
import Search from 'lucide-react/icons/search'
import Send from 'lucide-react/icons/send'
import Trash2 from 'lucide-react/icons/trash-2'
import Type from 'lucide-react/icons/type'
import UserPlus from 'lucide-react/icons/user-plus'
import Users from 'lucide-react/icons/users'
import ZoomIn from 'lucide-react/icons/zoom-in'
import ZoomOut from 'lucide-react/icons/zoom-out'
import { useEffect, useState } from 'react'

const TITLES = ['The first snow', 'A letter from the north', 'The road home', 'Nobody at the station', 'The lamp in the window', 'Two brothers', 'What the river took', 'The long night']

const CHAPTERS: readonly CommandGroup[] = [
  {
    options: Array.from({ length: 48 }, (_, index) => ({
      id: `chapter-${index + 1}`,
      label: `${TITLES[index % TITLES.length] ?? ''}, part ${Math.floor(index / TITLES.length) + 1}`,
      icon: <BookOpen />,
      hint: `Chapter ${index + 1}`,
    })),
  },
]

const PEOPLE: readonly CommandGroup[] = [
  {
    label: 'Online',
    options: [
      { id: 'ada', label: 'Ada Lovelace', hint: 'Translator' },
      { id: 'alan', label: 'Alan Turing', hint: 'Letterer' },
    ],
  },
  { label: 'Away', options: [{ id: 'grace', label: 'Grace Hopper', hint: 'Proofreader' }] },
]

const COMMANDS: readonly CommandGroup[] = [
  {
    label: 'Chapter',
    options: [
      { id: 'new', label: 'New chapter', words: 'add create', icon: <Plus />, keys: ['Ctrl', 'N'] },
      {
        id: 'open',
        label: 'Open a chapter',
        words: 'go jump',
        icon: <BookOpen />,
        page: { title: 'Open a chapter', back: 'Back to all commands', placeholder: 'Name or number', groups: CHAPTERS },
      },
      { id: 'pdf', label: 'Export as PDF', words: 'save print', icon: <FileText />, keys: ['Ctrl', 'E'] },
      { id: 'images', label: 'Export as images', words: 'png save', icon: <FileImage /> },
      { id: 'video', label: 'Export every chapter of this volume as one continuous vertical video', icon: <Film />, hint: 'Takes about an hour' },
      { id: 'publish', label: 'Publish', words: 'release share', icon: <Send />, disabled: true, hint: 'Two pages are not lettered' },
      { id: 'copy', label: 'Duplicate', icon: <Copy /> },
      { id: 'delete', label: 'Delete the chapter', words: 'remove', icon: <Trash2 /> },
    ],
  },
  {
    label: 'Page',
    options: [
      { id: 'clean', label: 'Clean the page', words: 'erase text', icon: <Eraser />, keys: ['C'] },
      { id: 'translate', label: 'Translate the page', icon: <Languages />, keys: ['T'] },
      { id: 'letter', label: 'Letter the page', words: 'font typeset', icon: <Type />, keys: ['L'] },
      { id: 'redraw', label: 'Redraw the background', icon: <Brush /> },
    ],
  },
  {
    label: 'View',
    options: [
      { id: 'in', label: 'Zoom in', icon: <ZoomIn />, keys: ['Ctrl', '+'] },
      { id: 'out', label: 'Zoom out', icon: <ZoomOut />, keys: ['Ctrl', '-'] },
      { id: 'grid', label: 'Show the grid', icon: <Grid2x2 />, keys: ['G'] },
      { id: 'dark', label: 'Dark mode', words: 'theme night', icon: <Moon /> },
    ],
  },
  {
    label: 'Team',
    options: [
      { id: 'invite', label: 'Invite someone', words: 'add people', icon: <UserPlus /> },
      {
        id: 'assign',
        label: 'Assign a reviewer',
        icon: <Users />,
        page: { title: 'Assign a reviewer', back: 'Back to all commands', placeholder: 'Name', groups: PEOPLE },
      },
    ],
  },
]

const HINTS = (
  <>
    <CommandHint keys={['↑', '↓']}>Move</CommandHint>
    <CommandHint keys={['Enter']}>Run</CommandHint>
  </>
)

const found = (count: number) => (count === 1 ? '1 command' : `${count} commands`)

export function Preview() {
  return (
    <div className="w-full max-w-lg">
      <Command
        aria-label="Commands"
        placeholder="Search for a command"
        empty="Nothing has this name"
        groups={COMMANDS}
        recent={{ label: 'Recent', ids: ['translate', 'open'] }}
        rows={5}
        hints={HINTS}
        status={found}
      />
    </div>
  )
}

export function Tiles() {
  const [open, setOpen] = useState(false)
  const [recent, setRecent] = useState(['translate', 'open'])
  const remember = ({ id }: CommandOption) => setRecent((ids) => [id, ...ids.filter((known) => known !== id)].slice(0, 3))
  return (
    <>
      <Button variant="raised" icon={<Search />} onClick={() => setOpen(true)}>
        Open with a frame
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        onSelect={remember}
        aria-label="Commands"
        placeholder="Search for a command"
        empty="Nothing has this name"
        groups={COMMANDS}
        recent={{ label: 'Recent', ids: recent }}
        hints={HINTS}
        status={found}
      />
    </>
  )
}

export function Plain() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="raised" icon={<Search />} onClick={() => setOpen(true)}>
        Open without a frame
      </Button>
      <CommandDialog
        variant="plain"
        open={open}
        onOpenChange={setOpen}
        aria-label="Commands"
        placeholder="Search for a command"
        empty="Nothing has this name"
        groups={COMMANDS}
      />
    </>
  )
}

export function Embedded() {
  return (
    <div className="w-80 max-w-full">
      <Command variant="plain" aria-label="Chapters" placeholder="Name or number" empty="No such chapter" groups={CHAPTERS} rows={3} />
    </div>
  )
}

export function Hotkey() {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState('none')
  useShortcut('mod+j', () => setOpen((shown) => !shown))
  return (
    <div className="flex flex-col items-center gap-group">
      <Kbd size="xl" keys={['Ctrl', 'J']} />
      <Text variant="description">Last command: {last}</Text>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        onSelect={({ label }) => setLast(label)}
        aria-label="Commands"
        placeholder="Search for a command"
        empty="Nothing has this name"
        groups={COMMANDS}
        hints={HINTS}
      />
    </div>
  )
}

export function Remote() {
  const [query, setQuery] = useState('')
  const [answer, setAnswer] = useState({ query: '', options: CHAPTERS[0]?.options ?? [] })
  useEffect(() => {
    const words = query.toLowerCase()
    const options = (CHAPTERS[0]?.options ?? []).filter(({ label }) => label.toLowerCase().includes(words))
    const reply = setTimeout(() => setAnswer({ query, options }), 800)
    return () => clearTimeout(reply)
  }, [query])
  return (
    <div className="w-80 max-w-full">
      <Command
        variant="plain"
        aria-label="Chapters on the server"
        placeholder="Search on the server"
        empty="No such chapter"
        loading={query === answer.query ? undefined : 'Searching'}
        groups={answer.options.length > 0 ? [{ options: answer.options }] : []}
        search={(groups) => groups}
        onQueryChange={setQuery}
        rows={3}
      />
    </div>
  )
}
