'use client'

import { Button } from '@mattymroz/tessera/button'
import { Tab, TabPanel, Tabs, TabsList, TABS_VARIANTS } from '@mattymroz/tessera/tabs'
import FileText from 'lucide-react/icons/file-text'
import Plus from 'lucide-react/icons/plus'
import { useState } from 'react'
import { Edge, LONG } from '../edge'

const CHAPTERS = Array.from({ length: 12 }, (_, index) => `Chapter ${index + 1}`)

function Closable() {
  const [chapters, setChapters] = useState(CHAPTERS)
  return (
    <Tabs defaultValue="Chapter 12">
      <TabsList aria-label="Chapters to close">
        {chapters.map((chapter) => (
          <Tab
            key={chapter}
            value={chapter}
            icon={<FileText />}
            dirty={chapter === 'Chapter 11'}
            disabled={chapter === 'Chapter 10'}
            onClose={() => setChapters((now) => now.filter((one) => one !== chapter))}
          >
            {chapter}
          </Tab>
        ))}
      </TabsList>
      <Button variant="ghost" size="sm" aria-label="Open all chapters" icon={<Plus />} onClick={() => setChapters(CHAPTERS)} />
      {chapters.map((chapter) => (
        <TabPanel key={chapter} value={chapter}>
          {chapter}
        </TabPanel>
      ))}
    </Tabs>
  )
}

export function TabsEdge() {
  return (
    <Edge data-edge-component="tabs" title="Tabs">
      <Closable />
      {TABS_VARIANTS.map((variant) => (
        <Tabs key={variant} variant={variant} size="xs" defaultValue="A">
          <TabsList aria-label={`One ${variant} tab`}>
            <Tab value="A">A</Tab>
          </TabsList>
          <TabPanel value="A">A</TabPanel>
        </Tabs>
      ))}
      {TABS_VARIANTS.map((variant) => (
        <Tabs key={variant} variant={variant} defaultValue="Chapter 1">
          <TabsList aria-label={`Many ${variant} tabs`}>
            {CHAPTERS.map((chapter) => (
              <Tab key={chapter} value={chapter} disabled={chapter === 'Chapter 2'}>
                {chapter}
              </Tab>
            ))}
          </TabsList>
          {CHAPTERS.map((chapter) => (
            <TabPanel key={chapter} value={chapter}>
              {chapter}
            </TabPanel>
          ))}
        </Tabs>
      ))}
      {TABS_VARIANTS.map((variant) => (
        <Tabs key={variant} variant={variant} size="xl" defaultValue="long">
          <TabsList aria-label={`A long ${variant} tab`}>
            <Tab value="long" icon={<FileText />} dirty={false}>
              {LONG}
            </Tab>
            <Tab value="short">Short</Tab>
          </TabsList>
          <TabPanel value="long">{LONG}</TabPanel>
          <TabPanel value="short">Short</TabPanel>
        </Tabs>
      ))}
    </Edge>
  )
}
