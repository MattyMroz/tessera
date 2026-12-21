'use client'

import { Tab, TabPanel, Tabs, TabsList, TABS_VARIANTS } from '@mattymroz/tessera/tabs'
import FileText from 'lucide-react/icons/file-text'
import { Edge, LONG } from '../edge'

const CHAPTERS = Array.from({ length: 12 }, (_, index) => `Chapter ${index + 1}`)

export function TabsEdge() {
  return (
    <Edge data-edge-component="tabs" title="Tabs">
      {TABS_VARIANTS.map((variant) => (
        <Tabs key={variant} variant={variant} defaultValue="A">
          <TabsList size="xs" aria-label={`One ${variant} tab`}>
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
        <Tabs key={variant} variant={variant} defaultValue="long">
          <TabsList size="xl" aria-label={`A long ${variant} tab`}>
            <Tab value="long" icon={<FileText />}>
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
