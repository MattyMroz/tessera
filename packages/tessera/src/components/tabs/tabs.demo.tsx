'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import { Tabs, type Tab } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'
import BookOpen from 'lucide-react/icons/book-open'
import FileText from 'lucide-react/icons/file-text'
import History from 'lucide-react/icons/history'
import Users from 'lucide-react/icons/users'
import { useState } from 'react'

const NOTES: readonly Tab[] = [
  { id: 'script', title: 'Script', icon: <FileText />, content: 'Rain on a tin roof. A cat waits at the door, and for three pages nobody lets it in.' },
  {
    id: 'glossary',
    title: 'Glossary',
    icon: <BookOpen />,
    unsaved: true,
    content: 'Senpai stays in the original. Every sound effect gets a small note under the picture instead of a translation.',
  },
  { id: 'names', title: 'Names', icon: <Users />, content: 'Ada runs the shop, Grace mends the boats, and Margaret writes the letters that nobody sends.' },
]

const CHAPTERS: readonly Tab[] = Array.from({ length: 12 }, (_, index) => ({
  id: `chapter-${index + 1}`,
  title: `Chapter ${index + 1}`,
  icon: <BookOpen />,
  unsaved: index === 7,
  disabled: index === 2,
  content: `Chapter ${index + 1} has ${18 + index} pages.`,
}))

const PROJECT: readonly Tab[] = [
  { id: 'overview', title: 'Overview', content: 'Twelve chapters are translated and two of them wait for a second pair of eyes.' },
  { id: 'files', title: 'Files', end: '13', content: 'A cover and twelve chapters, 22 MB together.' },
  { id: 'history', title: 'History', content: 'Saved today at 14:20 by Ada.' },
]

const LONG: readonly Tab[] = [
  { id: 'one', title: 'A name that does not want to be short', content: 'https://tessera.example/chapters/12/pages/3/bubbles/14/history/2026-12-23' },
  { id: 'two', title: 'Averyveryverylongwordwithoutasinglespaceinsideit', content: 'Averyveryverylongwordwithoutasinglespaceinsideit' },
  { id: 'three', title: 'Off', disabled: true },
]

function nameClose({ title }: Tab): string {
  return `Close ${title}`
}

function OpenTabs({ label, first, start }: { readonly label: string; readonly first: string; readonly start: readonly Tab[] }) {
  const [tabs, setTabs] = useState(start)
  const [open, setOpen] = useState(first)
  const close = (id: string): void => setTabs((now) => now.filter((tab) => tab.id !== id))
  if (tabs.length === 0) {
    return (
      <Button variant="soft" onClick={() => setTabs(start)}>
        Open them again
      </Button>
    )
  }
  return <Tabs label={label} tabs={tabs} value={open} onValueChange={setOpen} onClose={close} closeLabel={nameClose} unsavedLabel="Not saved" />
}

export function Preview() {
  return <OpenTabs label="Open notes" first="glossary" start={NOTES} />
}

export function InRow() {
  return (
    <Tabs
      variant="track"
      label="Page"
      tabs={[
        { id: 'original', title: 'Original' },
        { id: 'translation', title: 'Translation' },
      ]}
    />
  )
}

export function Plain() {
  return (
    <Group axis="column" gap="section">
      <Tabs label="Project" tabs={PROJECT} />
      <Card title="Chapter 12">
        <Tabs label="Project on a card" tabs={PROJECT} defaultValue="files" />
      </Card>
    </Group>
  )
}

export function Settings() {
  return (
    <Tabs
      label="Settings"
      tabs={[
        {
          id: 'account',
          title: 'Account',
          icon: <Users />,
          content: (
            <>
              <Field label="Name">
                <Input defaultValue="Ada Lovelace" />
              </Field>
              <Field label="Email" hint="Only for sign-in and invoices.">
                <Input defaultValue="ada@example.com" />
              </Field>
              <Group align="end">
                <Button>Save</Button>
              </Group>
            </>
          ),
        },
        {
          id: 'saving',
          title: 'Saving',
          icon: <History />,
          content: (
            <Group axis="column">
              <Switch defaultChecked>Save every change at once</Switch>
              <Switch>Keep the last ten versions</Switch>
            </Group>
          ),
        },
      ]}
    />
  )
}

export function OnTrack() {
  return (
    <Card title="Chapter 12" description="Translated by Ada and Grace.">
      <Tabs variant="track" label="Chapter" tabs={PROJECT} />
    </Card>
  )
}

export function Many() {
  return <OpenTabs label="Open chapters" first="chapter-8" start={CHAPTERS} />
}

export function Extremes() {
  return (
    <Group axis="column" gap="section">
      <Tabs label="Very long names" tabs={LONG} />
      <Tabs variant="track" label="Very long names on a track" tabs={LONG} defaultValue="two" />
      <Tabs label="One tab" tabs={[{ id: 'only', title: 'A', unsaved: true, content: <Text quiet>Nothing here yet.</Text> }]} unsavedLabel="Not saved" />
      <OpenTabs label="Tabs on the way out" first="glossary" start={NOTES.slice(0, 2)} />
    </Group>
  )
}
