'use client'

import { Accordion, AccordionItem } from '@mattymroz/tessera/accordion'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Bell from 'lucide-react/icons/bell'
import BookOpen from 'lucide-react/icons/book-open'
import HardDrive from 'lucide-react/icons/hard-drive'
import { useState } from 'react'

const STEPS = ['pages', 'letters', 'people']

export function Preview() {
  return (
    <Card title="Questions">
      <Accordion defaultOpenItems={['offline']}>
        <AccordionItem value="offline" title="Can I read without the internet?">
          Yes. Open a series, choose Read offline, and every page waits on this computer. A new chapter comes as soon as you are back.
        </AccordionItem>
        <AccordionItem value="people" title="Who sees what I read?">
          Nobody, until you share a list. Everybody who has the link sees the list, and nobody can change it.
        </AccordionItem>
        <AccordionItem value="money" title="What happens when I stop paying?">
          Your library stays. You read everything that you have kept offline, and new chapters wait for you.
        </AccordionItem>
      </Accordion>
    </Card>
  )
}

export function Several() {
  return (
    <Card title="Settings">
      <Accordion multiple defaultOpenItems={['reading', 'news']}>
        <AccordionItem value="reading" icon={<BookOpen />} title="Reading">
          <ToggleGroup label="Pages" defaultValue="one">
            <ToggleGroupItem value="one">One page</ToggleGroupItem>
            <ToggleGroupItem value="two">Two pages</ToggleGroupItem>
            <ToggleGroupItem value="strip">Long strip</ToggleGroupItem>
          </ToggleGroup>
        </AccordionItem>
        <AccordionItem value="news" icon={<Bell />} title="News" end="2 on">
          <Group axis="column" gap="seam">
            <Checkbox defaultChecked>New chapters</Checkbox>
            <Checkbox defaultChecked>Replies</Checkbox>
            <Checkbox>App updates</Checkbox>
          </Group>
        </AccordionItem>
        <AccordionItem value="storage" icon={<HardDrive />} title="Storage" end="8.1 GB">
          240 titles, 14 of them offline.
        </AccordionItem>
      </Accordion>
    </Card>
  )
}

export function StepByStep() {
  const [openItems, setOpenItems] = useState<readonly string[]>(STEPS.slice(0, 1))
  const next = STEPS[STEPS.indexOf(openItems[0] ?? '') + 1]
  return (
    <Card
      title="Publish chapter 12"
      actions={
        <Button disabled={next === undefined} onClick={() => next !== undefined && setOpenItems([next])}>
          Next step
        </Button>
      }
    >
      <Accordion openItems={openItems} onOpenItemsChange={setOpenItems}>
        <AccordionItem value="pages" title="Check the pages" end="24">
          Every page has its number, and no two pages are the same.
        </AccordionItem>
        <AccordionItem value="letters" title="Read all letters" end="118">
          Two bubbles have no text yet.
        </AccordionItem>
        <AccordionItem value="people" title="Choose the readers">
          Only the people from the list, or everybody who has the link.
        </AccordionItem>
      </Accordion>
    </Card>
  )
}

export function Extremes() {
  return (
    <Card>
      <Accordion multiple defaultOpenItems={['long', 'word', 'last']}>
        <AccordionItem value="long" title="A question that is long enough to take two lines, because a question that is cut in half helps nobody" end="New">
          <Group axis="column">
            <Text>An answer can hold anything, not only words.</Text>
            <Button variant="soft">Ask another one</Button>
          </Group>
        </AccordionItem>
        <AccordionItem value="off" title="Out of use" disabled>
          Nobody sees this.
        </AccordionItem>
        <AccordionItem value="word" title="Averyveryverylongwordwithoutasinglespaceinsideit">
          https://tessera.example/chapters/12/pages/3/bubbles/14/history/2026-12-23
        </AccordionItem>
        <AccordionItem value="last" title="No">
          No.
        </AccordionItem>
      </Accordion>
    </Card>
  )
}
