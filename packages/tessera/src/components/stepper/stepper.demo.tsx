'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Stepper } from '@mattymroz/tessera/stepper'
import { useState } from 'react'

const ORDER = [
  { title: 'Cart', description: '3 volumes' },
  { title: 'Address', description: 'Where to send it' },
  { title: 'Payment', description: 'Card or transfer' },
  { title: 'Summary', description: 'Read it once more' },
]

const CHAPTER = [{ title: 'Upload' }, { title: 'Translate' }, { title: 'Publish' }]

export function Preview() {
  const [step, setStep] = useState(2)
  return (
    <Group axis="column">
      <Stepper label="Order" items={ORDER} value={step} doneLabel="Done" />
      <Group>
        <Button variant="soft" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </Button>
        <Button onClick={() => setStep(step === ORDER.length ? 0 : step + 1)}>{step === ORDER.length ? 'Start again' : 'Continue'}</Button>
      </Group>
    </Group>
  )
}

export function InNarrowCard() {
  return (
    <Card title="Order">
      <Stepper label="Order" items={ORDER} value={2} doneLabel="Done" />
    </Card>
  )
}

export function OnlyTitles() {
  return (
    <Group axis="column">
      <Stepper label="Chapter 12" items={CHAPTER} value={1} doneLabel="Done" />
      <Stepper axis="column" label="Chapter 13" items={CHAPTER} value={1} doneLabel="Done" />
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Stepper label="Not started" items={CHAPTER} value={0} doneLabel="Done" />
      <Stepper label="Finished" items={CHAPTER} value={CHAPTER.length} doneLabel="Done" />
      <Stepper
        label="Uneven words"
        items={[
          { title: 'Upload', description: 'All the pages of the chapter, in the order in which they are read' },
          { title: 'Translate' },
          { title: 'Publish', description: 'A link' },
        ]}
        value={1}
        doneLabel="Done"
      />
      <Stepper
        axis="column"
        label="Long words"
        items={[
          { title: 'Find the bubbles', description: 'Page 7 is too dark to read, so the program looks at it twice and it takes a little longer than usual.' },
          { title: 'Pneumonoultramicroscopicsilicovolcanoconiosis' },
        ]}
        value={0}
        doneLabel="Done"
      />
    </Group>
  )
}
