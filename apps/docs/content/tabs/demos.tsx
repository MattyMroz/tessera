'use client'

import { confirm } from '@mattymroz/tessera/alert-dialog'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { CodeBlock } from '@mattymroz/tessera/code'
import { Input } from '@mattymroz/tessera/input'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'
import BookOpen from 'lucide-react/icons/book-open'
import Braces from 'lucide-react/icons/braces'
import FileCode from 'lucide-react/icons/file-code'
import FileText from 'lucide-react/icons/file-text'
import Folder from 'lucide-react/icons/folder'
import Hash from 'lucide-react/icons/hash'
import History from 'lucide-react/icons/history'
import Plus from 'lucide-react/icons/plus'
import { useState } from 'react'

// ── Data ──────────────────────────────────────────────────────────────────────

const FILES = [
  {
    name: 'page.tsx',
    icon: <FileCode />,
    dirty: false,
    code: `export default function Page() {
  const { files, open } = useFiles()

  return <Editor files={files} onOpen={open} />
}`,
  },
  {
    name: 'use-files.ts',
    icon: <FileCode />,
    dirty: false,
    code: `export function useFiles() {
  const [files, setFiles] = useState(['page.tsx'])
  const open = (name: string) => setFiles([...files, name])
  return { files, open }
}`,
  },
  {
    name: 'theme.css',
    icon: <Hash />,
    dirty: true,
    code: `@import '@mattymroz/tessera/tessera.css';

:root {
  color-scheme: light dark;
}`,
  },
  {
    name: 'README.md',
    icon: <FileText />,
    dirty: false,
    code: `# Atlas

Install with bun install.
Start with bun run dev.
The site answers on port 3000.`,
  },
  {
    name: 'package.json',
    icon: <Braces />,
    dirty: false,
    code: `{
  "name": "atlas",
  "type": "module",
  "scripts": { "dev": "next dev" }
}`,
  },
  {
    name: 'use-files.test.ts',
    icon: <FileCode />,
    dirty: false,
    code: `it('opens a second file', () => {
  const { result } = renderHook(useFiles)
  act(() => result.current.open('theme.css'))
  expect(result.current.files).toHaveLength(2)
})`,
  },
  {
    name: 'next.config.ts',
    icon: <FileCode />,
    dirty: false,
    code: `import type { NextConfig } from 'next'

export default {
  output: 'export',
} satisfies NextConfig`,
  },
]
const DRAFT = `export function draft() {
  const today = new Date()

  return today.getFullYear()
}`
const STEPS = ['name', 'members', 'done']

// ── Demos ─────────────────────────────────────────────────────────────────────

export function Preview() {
  const [files, setFiles] = useState(FILES)
  const [open, setOpen] = useState('use-files.ts')
  const [drafts, setDrafts] = useState(1)
  const close = (name: string) => setFiles((now) => now.filter((file) => file.name !== name))
  const add = () => {
    const name = `draft-${drafts}.ts`
    setDrafts(drafts + 1)
    setFiles([...files, { name, icon: <FileCode />, dirty: true, code: DRAFT }])
    setOpen(name)
  }
  return (
    <div className="w-full">
      <Tabs value={open} onValueChange={setOpen}>
        <TabsList aria-label="Open files">
          {files.map(({ name, icon, dirty }) => (
            <Tab key={name} value={name} icon={icon} dirty={dirty} onClose={() => close(name)}>
              {name}
            </Tab>
          ))}
        </TabsList>
        <Button variant="ghost" size="sm" aria-label="New file" icon={<Plus />} onClick={add} />
        {files.map(({ name, code }) => (
          <TabPanel key={name} value={name}>
            <CodeBlock aria-label={name}>{code}</CodeBlock>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  )
}

export function FolderLine() {
  return (
    <div className="grid w-full max-w-120 gap-card">
      <Tabs variant="folder" defaultValue="overview">
        <TabsList aria-label="Folder with a line">
          <Tab value="overview">Overview</Tab>
          <Tab value="files">Files</Tab>
          <Tab value="history">History</Tab>
        </TabsList>
        <TabPanel value="overview">Twelve pages are translated.</TabPanel>
        <TabPanel value="files">A cover and twelve pages, 22 MB.</TabPanel>
        <TabPanel value="history">Saved today at 14:20 by Ada.</TabPanel>
      </Tabs>
      <Card>
        <Tabs variant="folder" defaultValue="files">
          <TabsList aria-label="Folder with a line on a card">
            <Tab value="overview">Overview</Tab>
            <Tab value="files">Files</Tab>
            <Tab value="history">History</Tab>
          </TabsList>
          <TabPanel value="overview">Twelve pages are translated.</TabPanel>
          <TabPanel value="files">A cover and twelve pages, 22 MB.</TabPanel>
          <TabPanel value="history">Saved today at 14:20 by Ada.</TabPanel>
        </Tabs>
      </Card>
    </div>
  )
}

export function FolderBare() {
  return (
    <div className="grid w-full max-w-120 gap-card">
      <Tabs variant="folder-bare" defaultValue="overview">
        <TabsList aria-label="Folder without a line">
          <Tab value="overview">Overview</Tab>
          <Tab value="files">Files</Tab>
          <Tab value="history">History</Tab>
        </TabsList>
        <TabPanel value="overview">Twelve pages are translated.</TabPanel>
        <TabPanel value="files">A cover and twelve pages, 22 MB.</TabPanel>
        <TabPanel value="history">Saved today at 14:20 by Ada.</TabPanel>
      </Tabs>
      <Card>
        <Tabs variant="folder-bare" defaultValue="files">
          <TabsList aria-label="Folder without a line on a card">
            <Tab value="overview">Overview</Tab>
            <Tab value="files">Files</Tab>
            <Tab value="history">History</Tab>
          </TabsList>
          <TabPanel value="overview">Twelve pages are translated.</TabPanel>
          <TabPanel value="files">A cover and twelve pages, 22 MB.</TabPanel>
          <TabPanel value="history">Saved today at 14:20 by Ada.</TabPanel>
        </Tabs>
      </Card>
    </div>
  )
}

export function Track() {
  return (
    <Tabs variant="track" defaultValue="pages">
      <TabsList aria-label="Project on a track">
        <Tab value="pages" icon={<BookOpen />}>
          Pages
        </Tab>
        <Tab value="files" icon={<Folder />}>
          Files
        </Tab>
        <Tab value="log" icon={<History />}>
          Log
        </Tab>
      </TabsList>
    </Tabs>
  )
}

export function Line() {
  return (
    <Tabs variant="line" defaultValue="pages">
      <TabsList aria-label="Project on a line">
        <Tab value="pages">Pages</Tab>
        <Tab value="files">Files</Tab>
        <Tab value="log">Log</Tab>
      </TabsList>
    </Tabs>
  )
}

export function Unsaved() {
  const [chapters, setChapters] = useState(['Chapter 1', 'Chapter 2', 'Chapter 3'])
  const close = async (name: string) => {
    const sure =
      name !== 'Chapter 2' ||
      (await confirm({ title: 'Close Chapter 2?', description: 'Your last change is not saved.', tone: 'danger', confirmLabel: 'Close', cancelLabel: 'Keep it' }))
    if (sure) setChapters((now) => now.filter((chapter) => chapter !== name))
  }
  return (
    <div className="w-full max-w-120">
      <Tabs defaultValue="Chapter 2">
        <TabsList aria-label="Open chapters">
          {chapters.map((name) => (
            <Tab key={name} value={name} dirty={name === 'Chapter 2'} onClose={() => void close(name)}>
              {name}
            </Tab>
          ))}
        </TabsList>
        {chapters.map((name) => (
          <TabPanel key={name} value={name}>
            <Text as="p">{`The text of ${name}.`}</Text>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  )
}

export function Steps() {
  const [step, setStep] = useState('name')
  const next = STEPS[STEPS.indexOf(step) + 1]
  return (
    <Tabs variant="track" value={step} onValueChange={setStep}>
      <TabsList aria-label="New project">
        <Tab value="name">Name</Tab>
        <Tab value="members">Members</Tab>
        <Tab value="done">Done</Tab>
      </TabsList>
      <TabPanel value="name">
        <div className="grid h-7">
          <Input aria-label="Name of the project" defaultValue="Winter" />
        </div>
      </TabPanel>
      <TabPanel value="members">
        <div className="grid h-7">
          <Input aria-label="Email of a member" placeholder="name@example.com" />
        </div>
      </TabPanel>
      <TabPanel value="done">
        <div className="grid h-7 items-center">
          <Text>The project is ready.</Text>
        </div>
      </TabPanel>
      <Button variant="solid" disabled={next === undefined} onClick={() => next !== undefined && setStep(next)}>
        Continue
      </Button>
    </Tabs>
  )
}

export function InCard() {
  return (
    <Card>
      <CardHeader level={4} title="Account" />
      <Tabs variant="line" defaultValue="profile">
        <TabsList aria-label="Account">
          <Tab value="profile">Profile</Tab>
          <Tab value="email">Email</Tab>
          <Tab value="billing" disabled>
            Billing
          </Tab>
        </TabsList>
        <TabPanel value="profile" keepMounted>
          <div className="grid">
            <Input aria-label="Name" defaultValue="Ada Lovelace" />
          </div>
        </TabPanel>
        <TabPanel value="email" keepMounted>
          <div className="grid">
            <Input aria-label="Email" defaultValue="ada@example.com" />
          </div>
        </TabPanel>
      </Tabs>
    </Card>
  )
}
