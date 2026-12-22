'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { DurationField } from '@mattymroz/tessera/duration-field'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { LinkField } from '@mattymroz/tessera/link-field'
import { ShortcutField } from '@mattymroz/tessera/shortcut-field'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const MINUTE = 60
const HOUR = 60 * MINUTE
const LINK_LABELS = { paste: 'Paste', confirm: 'Add the link', wrong: 'Write an address of a page.', open: 'opens in a new tab', copy: 'Copy the address', copied: 'Copied', notCopied: 'Not copied', remove: 'Remove the link' }

export function Preview() {
  return (
    <div className="w-88 max-w-full">
      <Card container>
        <CardHeader level={2} title={<InlineEdit aria-label="Name of the timer" placeholder="A name" required defaultValue="Morning drawing" />} />
        <Field>
          <FieldLabel>Drawing</FieldLabel>
          <DurationField locale="en" presetsLabel="Usual lengths" presets={[25 * MINUTE, 50 * MINUTE, 90 * MINUTE]} defaultValue={50 * MINUTE} />
        </Field>
        <Field>
          <FieldLabel>Break</FieldLabel>
          <DurationField variant="stepper" stepLabels={['Shorter break', 'Longer break']} step={30} locale="en" units={['minute', 'second']} max={30 * MINUTE} defaultValue={5 * MINUTE + 30} />
        </Field>
        <Field>
          <FieldLabel>Start and stop</FieldLabel>
          <ShortcutField placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" defaultValue="mod+shift+d" />
        </Field>
      </Card>
    </div>
  )
}

export function Plain() {
  return (
    <div className="w-full max-w-56">
      <DurationField aria-label="Length" locale="en" defaultValue={90 * MINUTE} />
    </div>
  )
}

export function Stepper() {
  return (
    <div className="w-full max-w-56">
      <DurationField variant="stepper" stepLabels={['15 minutes less', '15 minutes more']} step={15} aria-label="Length" locale="en" max={12 * HOUR} defaultValue={90 * MINUTE} />
    </div>
  )
}

export function Ready() {
  return (
    <div className="w-full max-w-56">
      <DurationField aria-label="Length" locale="en" presetsLabel="Usual lengths" presets={[15 * MINUTE, 30 * MINUTE, 45 * MINUTE, HOUR]} defaultValue={30 * MINUTE} />
    </div>
  )
}

export function Invite() {
  return (
    <div className="w-80 max-w-full">
      <Card container>
        <Field>
          <FieldLabel>Call</FieldLabel>
          <LinkField labels={LINK_LABELS} placeholder="Paste or type a link" defaultValue="https://calls.example/printer-tuesday" />
        </Field>
        <Field>
          <FieldLabel>Length</FieldLabel>
          <FieldDescription>From 15 minutes to 3 hours.</FieldDescription>
          <DurationField variant="stepper" stepLabels={['15 minutes less', '15 minutes more']} step={15} locale="en" min={15 * MINUTE} max={3 * HOUR} defaultValue={45 * MINUTE} />
        </Field>
      </Card>
    </div>
  )
}

export function Talks() {
  const [lengths, setLengths] = useState([20 * MINUTE, 45 * MINUTE, 15 * MINUTE])
  const together = lengths.reduce((sum, length) => sum + length, 0) / MINUTE
  return (
    <div className="flex w-72 max-w-full flex-col gap-group">
      {['Welcome', 'Ink and water', 'Questions'].map((talk, index) => (
        <div key={talk} className="flex items-center justify-between gap-group">
          <Text>{talk}</Text>
          <DurationField aria-label={talk} locale="en" value={lengths[index] ?? 0} onValueChange={(length) => setLengths(lengths.map((old, place) => (place === index ? length : old)))} />
        </div>
      ))}
      <Text variant="description" role="status" numeric>{`${together} minutes together, ${Math.max(0, 120 - together)} left of the evening`}</Text>
    </div>
  )
}

export function Languages() {
  return (
    <div className="flex w-full max-w-56 flex-col gap-group">
      <DurationField aria-label="Czas trwania" locale="pl" defaultValue={90 * MINUTE} />
      <DurationField aria-label="Dauer" locale="de" units={['day', 'hour']} defaultValue={50 * HOUR} />
      <DurationField aria-label="長さ" locale="ja" units={['hour', 'minute', 'second']} defaultValue={90 * MINUTE + 5} />
    </div>
  )
}

export function States() {
  return (
    <div className="flex w-full max-w-56 flex-col gap-group">
      <DurationField aria-label="Zero" locale="en" />
      <DurationField aria-label="Too long" locale="en" defaultValue={13 * HOUR} aria-invalid />
      <DurationField aria-label="Only to read" locale="en" defaultValue={90 * MINUTE} readOnly />
      <DurationField variant="stepper" stepLabels={['Less', 'More']} aria-label="Off" locale="en" defaultValue={90 * MINUTE} disabled />
    </div>
  )
}
