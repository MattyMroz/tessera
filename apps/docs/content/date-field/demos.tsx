'use client'

import { Button } from '@mattymroz/tessera/button'
import { Calendar } from '@mattymroz/tessera/calendar'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { ColorPicker } from '@mattymroz/tessera/color-picker'
import { DateField, DateRangeField, type DatePreset, type DateSpan } from '@mattymroz/tessera/date-field'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const LABELS = { open: 'Open the calendar', previous: 'Previous', next: 'Next', choose: 'choose a month' }
const RANGE_LABELS = { ...LABELS, from: 'From', to: 'To' }
const COLOR_LABELS = {
  open: 'Open the color picker',
  value: 'Color value',
  saturation: 'Saturation',
  brightness: 'Brightness',
  hue: 'Hue',
  opacity: 'Opacity',
  eyedropper: 'Pick a color from the screen',
  swatches: 'Palette',
  format: 'Notation',
}
const TODAY = '2026-12-22'
const PERIODS: readonly DatePreset[] = [
  { label: 'Today', value: [TODAY, TODAY] },
  { label: 'Last 7 days', value: ['2026-12-16', TODAY] },
  { label: 'Last 30 days', value: ['2026-11-23', TODAY] },
  { label: 'This month', value: ['2026-12-01', '2026-12-31'] },
  { label: 'This year', value: ['2026-01-01', '2026-12-31'] },
]
const DAY = 86_400_000
const PAGES_PER_DAY = 42

function pagesIn([from, to]: DateSpan): number {
  return ((Date.parse(to) - Date.parse(from)) / DAY + 1) * PAGES_PER_DAY
}

export function Preview() {
  return (
    <div className="w-full max-w-120">
      <Card container>
        <Field>
          <FieldLabel>Release</FieldLabel>
          <DateField locale="en-US" labels={LABELS} today={TODAY} defaultValue="2026-12-24" />
        </Field>
        <Field>
          <FieldLabel>Reminder</FieldLabel>
          <DateField locale="en-US" labels={LABELS} today={TODAY} timeLabel="Time" clearLabel="Clear" defaultValue="2026-12-23T14:30" />
        </Field>
        <Field>
          <FieldLabel>Holidays</FieldLabel>
          <DateRangeField locale="en-US" labels={RANGE_LABELS} today={TODAY} clearLabel="Clear" defaultValue={['2026-12-25', '2027-01-06']} />
        </Field>
      </Card>
    </div>
  )
}

export function Typed() {
  return <DateField aria-label="Release" locale="en-US" labels={LABELS} today={TODAY} defaultValue="2026-12-24" />
}

export function Pressed() {
  return <DateField variant="button" aria-label="Release" placeholder="Choose a day" locale="en-US" labels={LABELS} today={TODAY} defaultValue="2026-12-24" />
}

export function Range() {
  return (
    <DateRangeField
      aria-label="Holidays"
      locale="en-US"
      labels={RANGE_LABELS}
      today={TODAY}
      presetsLabel="Periods"
      presets={PERIODS}
      clearLabel="Clear"
      defaultValue={['2026-12-16', '2026-12-22']}
    />
  )
}

export function Timed() {
  return <DateField aria-label="Reminder" locale="en-US" labels={LABELS} today={TODAY} timeLabel="Time" clearLabel="Clear" defaultValue="2026-12-24T14:30" />
}

export function Birthday() {
  const [saved, setSaved] = useState('')
  return (
    <form
      className="w-80"
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(String(new FormData(event.currentTarget).get('birthday')))
      }}
    >
      <Card>
        <Field>
          <FieldLabel>Birthday</FieldLabel>
          <FieldDescription>{saved === '' ? 'Type it, or paste the whole date.' : `Saved as ${saved}.`}</FieldDescription>
          <DateField name="birthday" locale="en-US" calendar={false} required max={TODAY} />
          <FieldError />
        </Field>
        <CardActions>
          <Button type="submit" variant="solid">
            Save
          </Button>
        </CardActions>
      </Card>
    </form>
  )
}

export function Report() {
  const [period, setPeriod] = useState<DateSpan | null>(['2026-12-16', TODAY])
  return (
    <div className="w-full max-w-110">
      <Card>
        <CardHeader
          level={3}
          title="Pages translated"
          action={
            <DateRangeField
              variant="button"
              aria-label="Period"
              placeholder="Choose a period"
              locale="en-US"
              labels={RANGE_LABELS}
              today={TODAY}
              max={TODAY}
              presetsLabel="Periods"
              presets={PERIODS.slice(0, 3)}
              value={period}
              onValueChange={setPeriod}
            />
          }
        />
        <Text variant="description">{period ? `${pagesIn(period).toLocaleString('en-US')} pages in this period.` : 'No period.'}</Text>
      </Card>
    </div>
  )
}

export function Event() {
  return (
    <div className="w-full max-w-110">
      <Card container>
        <CardHeader level={3} title="New event" />
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input defaultValue="Volume 12 goes out" />
        </Field>
        <Field>
          <FieldLabel>Starts</FieldLabel>
          <DateField locale="en-GB" labels={LABELS} today={TODAY} timeLabel="Time" timeStep={30} defaultValue="2026-12-24T18:00" />
        </Field>
        <Field>
          <FieldLabel>Color</FieldLabel>
          <ColorPicker labels={COLOR_LABELS} defaultValue="#22c55e" />
        </Field>
      </Card>
    </div>
  )
}

export function Both() {
  const [day, setDay] = useState('2026-12-24')
  return (
    <Card>
      <DateField aria-label="Release" locale="en-US" calendar={false} value={day} onValueChange={setDay} />
      <Calendar locale="en-US" labels={LABELS} today={TODAY} value={day} onValueChange={setDay} />
    </Card>
  )
}
