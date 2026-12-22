'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Carousel } from '@mattymroz/tessera/carousel'
import { Stepper, Timeline, TimelineItem, type StepperStep } from '@mattymroz/tessera/stepper'
import { Text } from '@mattymroz/tessera/text'
import Languages from 'lucide-react/icons/languages'
import MessageSquare from 'lucide-react/icons/message-square'
import Rocket from 'lucide-react/icons/rocket'
import Upload from 'lucide-react/icons/upload'
import { useState } from 'react'

const STATES = { done: 'Done', current: 'You are here', error: 'Needs a fix', upcoming: 'Not started' } as const
const count = (at: number, all: number) => `${at} of ${all}`

const CHECKOUT: readonly StepperStep[] = [
  { label: 'Cart', description: '3 volumes' },
  { label: 'Address', description: 'Where to send it' },
  { label: 'Payment', description: 'Card or transfer' },
  { label: 'Summary', description: 'Read it once more' },
]

export function Preview() {
  const [step, setStep] = useState(1)
  const finished = step === CHECKOUT.length
  return (
    <div className="w-full max-w-140">
      <Card>
        <CardHeader level={2} title={finished ? 'Order sent' : (CHECKOUT[step]?.label ?? '')} />
        <Stepper aria-label="Order" steps={CHECKOUT} value={step} onValueChange={setStep} stateLabels={STATES} countLabel={count} />
        <CardActions>
          <Button disabled={step === 0} onClick={() => setStep(step - 1)}>
            Back
          </Button>
          <Button variant="solid" onClick={() => setStep(finished ? 0 : step + 1)}>
            {finished ? 'Start again' : 'Continue'}
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}

const PUBLISH: readonly StepperStep[] = [{ label: 'Upload' }, { label: 'Translate' }, { label: 'Check' }, { label: 'Publish' }]

export function Marks() {
  const [step, setStep] = useState(2)
  return (
    <div className="w-full">
      <Stepper aria-label="Publishing" steps={PUBLISH} value={step} reached={3} onValueChange={setStep} stateLabels={STATES} countLabel={count} />
    </div>
  )
}

export function Bars() {
  const [step, setStep] = useState(2)
  return (
    <div className="w-full">
      <Stepper variant="bars" aria-label="Publishing" steps={PUBLISH} value={step} reached={3} onValueChange={setStep} stateLabels={STATES} countLabel={count} />
    </div>
  )
}

export function Vertical() {
  const [step, setStep] = useState(1)
  return (
    <div className="w-64 max-w-full">
      <Stepper orientation="vertical" aria-label="Order" steps={CHECKOUT} value={step} reached={3} onValueChange={setStep} stateLabels={STATES} countLabel={count} />
    </div>
  )
}

const TOUR = [
  { label: 'Upload', about: 'Drop the pages in the order they are read.' },
  { label: 'Translate', about: 'Pick the language. Names stay as they are.' },
  { label: 'Check', about: 'Read it once. The doubtful bubbles are marked.' },
  { label: 'Publish', about: 'Send a link, or files a printing house accepts.' },
] as const

export function Tour() {
  const [at, setAt] = useState(0)
  return (
    <div className="flex w-full max-w-140 flex-col gap-group">
      <Stepper variant="bars" aria-label="How it works" steps={TOUR.map(({ label }) => ({ label }))} value={at} reached={TOUR.length} onValueChange={setAt} stateLabels={STATES} countLabel={count} />
      <Carousel variant="single" indicator="none" value={at} onValueChange={setAt} aria-label="How it works" previousLabel="Previous step" nextLabel="Next step" placeLabel={count}>
        {TOUR.map(({ label, about }) => (
          <Card key={label}>
            <CardHeader level={3} title={label} description={about} />
          </Card>
        ))}
      </Carousel>
    </div>
  )
}

const PIPELINE: readonly StepperStep[] = [
  { label: 'Read the pages', description: '24 pages in 12 seconds' },
  { label: 'Find the bubbles', description: '118 bubbles' },
  { label: 'Read the text', description: 'Page 7 is too dark to read. Replace it and run this step again.', failed: true },
  { label: 'Translate' },
  { label: 'Set the letters' },
]

export function Failed() {
  return (
    <div className="w-80 max-w-full">
      <Card>
        <CardHeader level={3} title="Chapter 12" />
        <Stepper orientation="vertical" aria-label="Chapter 12" steps={PIPELINE} value={2} stateLabels={STATES} countLabel={count} />
        <CardActions>
          <Button variant="soft">Replace page 7</Button>
          <Button variant="solid">Run again</Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function History() {
  return (
    <div className="w-96 max-w-full">
      <Timeline aria-label="History of chapter 12">
        <TimelineItem icon={<Rocket />} tone="success" title="Published" time="Today, 14:02" dateTime="2026-12-22T14:02" description="Seen by 312 readers so far." />
        <TimelineItem
          media={
            <Avatar alt="">
              GH
            </Avatar>
          }
          title="Grace approved the letters"
          time="Today, 11:40"
          dateTime="2026-12-22T11:40"
        />
        <TimelineItem icon={<MessageSquare />} title="Two comments on page 7" time="Yesterday" dateTime="2026-12-21" description={<Text variant="description">“The sign over the door should stay in Japanese.”</Text>} />
        <TimelineItem icon={<Languages />} title="Translated into English" time="19 Dec" dateTime="2026-12-19" />
        <TimelineItem icon={<Upload />} title="24 pages added" time="18 Dec" dateTime="2026-12-18" />
      </Timeline>
    </div>
  )
}
