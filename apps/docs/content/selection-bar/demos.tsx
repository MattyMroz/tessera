'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Listbox, type ListboxOption } from '@mattymroz/tessera/listbox'
import { MenuItem } from '@mattymroz/tessera/menu'
import { SelectionBar } from '@mattymroz/tessera/selection-bar'
import { Text } from '@mattymroz/tessera/text'
import { ToolbarButton, ToolbarMenu } from '@mattymroz/tessera/toolbar'
import Archive from 'lucide-react/icons/archive'
import Download from 'lucide-react/icons/download'
import FolderInput from 'lucide-react/icons/folder-input'
import MailOpen from 'lucide-react/icons/mail-open'
import RotateCw from 'lucide-react/icons/rotate-cw'
import Trash2 from 'lucide-react/icons/trash-2'
import { useState } from 'react'

const PAGES: readonly ListboxOption[] = Array.from({ length: 48 }, (_, index) => ({
  value: String(index + 1),
  label: index === 0 ? 'Cover' : `Page ${index + 1}`,
  trail: `${((index * 7) % 13) + 4} bubbles`,
}))

function pagesOf(count: number) {
  return count === 1 ? '1 page' : `${count} pages`
}

export function Preview() {
  const [pages, setPages] = useState(PAGES)
  const [chosen, setChosen] = useState(['3', '4', '5'])
  const remove = () => {
    setPages(pages.filter(({ value }) => !chosen.includes(value)))
    setChosen([])
  }
  return (
    <div className="w-80 max-w-full">
      <Card>
        <CardHeader
          level={2}
          title="Chapter 12"
          action={
            <Button variant="soft" disabled={pages === PAGES} onClick={() => setPages(PAGES)}>
              Restore
            </Button>
          }
        />
        <Listbox aria-label="Pages" multiple options={pages} value={chosen} onValueChange={setChosen} maxHeight={284} empty="No pages left" />
        <SelectionBar
          aria-label="Chosen pages"
          count={chosen.length}
          total={PAGES.length}
          label={pagesOf}
          clearLabel="Clear the choice"
          onClear={() => setChosen([])}
          rest={<Text variant="description">Choose pages with Ctrl or Shift</Text>}
        >
          <ToolbarButton label="Rotate" icon={<RotateCw />} />
          <ToolbarButton label="Download" icon={<Download />} />
          <ToolbarButton label="Delete" icon={<Trash2 />} onClick={remove} />
        </SelectionBar>
      </Card>
    </div>
  )
}

const LETTERS: readonly ListboxOption[] = [
  { value: 'lena', label: 'Lena Hoffmann', trail: '09:41' },
  { value: 'print', label: 'The print shop', trail: '09:12' },
  { value: 'priya', label: 'Priya Raman', trail: '08:20' },
  { value: 'alexei', label: 'Alexei Petrov', trail: '07:45' },
  { value: 'library', label: 'City library', trail: 'Yesterday' },
  { value: 'marek', label: 'Marek Zieliński', trail: 'Monday' },
]

function lettersOf(count: number) {
  return count === 1 ? '1 letter' : `${count} letters`
}

export function Foot() {
  const [chosen, setChosen] = useState(['print', 'priya'])
  return (
    <div className="w-72 max-w-full">
      <Card>
        <CardHeader level={3} title="Letters" />
        <Listbox aria-label="Letters" multiple options={LETTERS} value={chosen} onValueChange={setChosen} />
        <SelectionBar
          aria-label="Chosen letters"
          count={chosen.length}
          total={LETTERS.length}
          label={lettersOf}
          clearLabel="Clear the choice"
          onClear={() => setChosen([])}
          rest={<Text variant="description">{lettersOf(LETTERS.length)}, 2 unread</Text>}
        >
          <ToolbarButton label="Mark as read" icon={<MailOpen />} />
          <ToolbarButton label="Archive" icon={<Archive />} />
        </SelectionBar>
      </Card>
    </div>
  )
}

export function Floating() {
  const [chosen, setChosen] = useState(['print', 'priya'])
  return (
    <div className="flex w-72 max-w-full flex-col gap-group">
      <Listbox aria-label="Letters under a floating bar" multiple options={LETTERS} value={chosen} onValueChange={setChosen} />
      <SelectionBar
        variant="raised"
        aria-label="Chosen letters in a floating bar"
        count={chosen.length}
        total={LETTERS.length}
        label={lettersOf}
        clearLabel="Clear the choice"
        onClear={() => setChosen([])}
      >
        <ToolbarButton label="Mark as read" icon={<MailOpen />} />
        <ToolbarButton label="Archive" icon={<Archive />} />
      </SelectionBar>
    </div>
  )
}

export function Head() {
  const [chosen, setChosen] = useState(['print', 'priya'])
  return (
    <div className="w-72 max-w-full">
      <Card>
        <SelectionBar
          aria-label="Chosen letters at the top"
          count={chosen.length}
          total={LETTERS.length}
          label={lettersOf}
          clearLabel="Clear the choice"
          onClear={() => setChosen([])}
          rest={<Heading level={3}>Letters</Heading>}
        >
          <ToolbarButton label="Mark as read" icon={<MailOpen />} />
          <ToolbarButton label="Archive" icon={<Archive />} />
        </SelectionBar>
        <Listbox aria-label="Letters under the bar" multiple options={LETTERS} value={chosen} onValueChange={setChosen} />
      </Card>
    </div>
  )
}

const FILES: readonly ListboxOption[] = [
  { value: 'cover', label: 'cover.png', trail: '2.4 MB' },
  { value: 'script', label: 'script.docx', trail: '86 KB' },
  { value: 'glossary', label: 'glossary.csv', trail: '12 KB' },
  { value: 'voices', label: 'voices.zip', trail: '148 MB' },
  { value: 'notes', label: 'notes.md', trail: '4 KB' },
]

function filesOf(count: number) {
  return `${count} selected`
}

export function Names() {
  const [chosen, setChosen] = useState<string[]>([])
  return (
    <div className="flex w-96 max-w-full flex-col gap-group">
      <Listbox aria-label="Files" mark="check" multiple="toggle" options={FILES} value={chosen} onValueChange={setChosen} />
      <SelectionBar variant="raised" aria-label="Chosen files" count={chosen.length} total={FILES.length} label={filesOf} clearLabel="Clear" onClear={() => setChosen([])}>
        <ToolbarButton label="Download" showLabel icon={<Download />} />
        <ToolbarMenu label="Move to" showLabel icon={<FolderInput />}>
          <MenuItem>Drafts</MenuItem>
          <MenuItem>Archive</MenuItem>
          <MenuItem>Trash</MenuItem>
        </ToolbarMenu>
      </SelectionBar>
    </div>
  )
}
