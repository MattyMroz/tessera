'use client'

import { Affix, BackToTop } from '@mattymroz/tessera/affix'
import { Group as Line } from '@mattymroz/tessera/blocks/group'
import { Layer } from '@mattymroz/tessera/blocks/layer'
import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import ArrowLeft from 'lucide-react/icons/arrow-left'
import MessageCircle from 'lucide-react/icons/message-circle'
import { useState } from 'react'

const SENTENCES = [
  'The train left the station four minutes late, and nobody on the platform looked up.',
  'Snow lay on the rails, on the roof of the ticket office and on the hat of the man who sold the tickets.',
  'He had one ticket left. It had no price and no date, only the name of a village that was on no map.',
]
const STORY = Array.from({ length: 24 }, (_, index) => SENTENCES[index % SENTENCES.length])

function Story() {
  return STORY.map((sentence, index) => (
    <Text key={index} as="p">
      {sentence}
    </Text>
  ))
}

export function Preview() {
  return (
    <>
      <Text quiet>The button stands in the corner of the window and stays there when the page scrolls.</Text>
      <Affix>
        <Button variant="raised" icon={<MessageCircle />}>
          Ask a question
        </Button>
      </Affix>
    </>
  )
}

export function ToTheTop() {
  return (
    <Group axis="column">
      <Button variant="ghost" icon={<ArrowLeft />}>
        All chapters
      </Button>
      <Story />
      <BackToTop label="Back to the top" />
    </Group>
  )
}

export function OverBar() {
  return (
    <Group axis="column">
      <Story />
      <Layer place="sticky" side="bottom">
        <Line spread>
          <Text kind="label">Chapter 12</Text>
          <Button variant="ghost">Next chapter</Button>
        </Line>
      </Layer>
      <BackToTop label="Back to the top" />
    </Group>
  )
}

export function Led() {
  const [isOpen, setOpen] = useState(false)
  return (
    <>
      <Button variant="soft" onClick={() => setOpen(!isOpen)}>
        {isOpen ? 'Send the note away' : 'Bring the note'}
      </Button>
      <Affix align="center" open={isOpen}>
        <Button variant="raised" onClick={() => setOpen(false)}>
          Two new chapters
        </Button>
      </Affix>
    </>
  )
}

export function Extremes() {
  return (
    <>
      <Affix side="top" align="start">
        <Button variant="raised">Top start</Button>
      </Affix>
      <Affix side="top" align="end">
        <Button variant="raised">Top end</Button>
      </Affix>
      <Affix side="bottom" align="center">
        <Button variant="raised">Words that are far too long for a button in the corner of a small window</Button>
      </Affix>
    </>
  )
}
