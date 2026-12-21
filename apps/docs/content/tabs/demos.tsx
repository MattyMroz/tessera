'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Input } from '@mattymroz/tessera/input'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'
import BookOpen from 'lucide-react/icons/book-open'
import Folder from 'lucide-react/icons/folder'
import History from 'lucide-react/icons/history'
import { useState } from 'react'

const VIEWS = [
  { value: 'overview', title: 'Overview', text: 'Twelve pages are translated and three wait for a review.' },
  { value: 'files', title: 'Files', text: 'A cover, twelve pages and a list of notes, 22 MB in all.' },
  { value: 'history', title: 'History', text: 'Page 12 was changed today at 14:20 and saved by Ada.' },
]
const STEPS = ['name', 'members', 'done']

export function Preview() {
  return (
    <div className="w-full max-w-72">
      <Tabs defaultValue="overview">
        <TabsList aria-label="Project">
          {VIEWS.map(({ value, title }) => (
            <Tab key={value} value={value}>
              {title}
            </Tab>
          ))}
        </TabsList>
        {VIEWS.map(({ value, text }) => (
          <TabPanel key={value} value={value}>
            <Card>
              <Text as="p">{text}</Text>
            </Card>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  )
}

export function Folders() {
  return (
    <div className="w-full max-w-120">
      <Tabs defaultValue="page">
        <TabsList aria-label="Open files">
          <Tab value="page">page.tsx</Tab>
          <Tab value="styles">globals.css</Tab>
          <Tab value="readme">README.md</Tab>
          <Tab value="config">next.config.ts</Tab>
        </TabsList>
        <TabPanel value="page">The page of the project and its three sections.</TabPanel>
        <TabPanel value="styles">One import of the library, nothing else.</TabPanel>
        <TabPanel value="readme">How to start, in five lines.</TabPanel>
        <TabPanel value="config">Static export, no server.</TabPanel>
      </Tabs>
    </div>
  )
}

export function Track() {
  return (
    <Tabs variant="track" defaultValue="pages">
      <TabsList aria-label="Project on a track">
        <Tab value="pages">Pages</Tab>
        <Tab value="files">Files</Tab>
        <Tab value="log">Log</Tab>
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

export function Icons() {
  return (
    <Tabs variant="track" defaultValue="pages">
      <TabsList aria-label="Project with icons">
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

export function Steps() {
  const [step, setStep] = useState('name')
  const next = STEPS[STEPS.indexOf(step) + 1]
  return (
    <Tabs variant="track" defaultValue="name" value={step} onValueChange={setStep}>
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
