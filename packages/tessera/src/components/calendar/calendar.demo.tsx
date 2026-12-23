'use client'

import { Button } from '@mattymroz/tessera/button'
import { Calendar, type CalendarSpan } from '@mattymroz/tessera/calendar'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { useState, type SubmitEvent } from 'react'

const TODAY = '2026-12-23'
const HOLIDAYS: ReadonlySet<string> = new Set(['2026-12-24', '2026-12-25', '2026-12-26', '2027-01-01', '2027-01-06'])

function isWeekend(day: string): boolean {
  return [0, 6].includes(new Date(day).getUTCDay())
}

export function Preview() {
  const [day, setDay] = useState('2026-12-15')
  return (
    <Group axis="column">
      <Calendar label="Release of chapter 12" locale="en-US" today={TODAY} value={day} onValueChange={setDay} />
      <Text quiet>{`Chapter 12 goes out on ${day}`}</Text>
    </Group>
  )
}

export function Days() {
  const [days, setDays] = useState<CalendarSpan | null>(['2026-12-09', '2026-12-22'])
  return (
    <Card
      title="Away from the desk"
      description={days ? `From ${days[0]} to ${days[1]}` : 'Nobody is away'}
      actions={
        <>
          <Button variant="ghost" onClick={() => setDays(null)}>
            Clear
          </Button>
          <Button variant="soft" onClick={() => setDays(['2027-07-05', '2027-07-18'])}>
            Summer break
          </Button>
        </>
      }
    >
      <Calendar range label="Days away" locale="en-GB" today={TODAY} value={days} onValueChange={setDays} />
    </Card>
  )
}

export function InForm() {
  const [sent, setSent] = useState('')
  const send = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    setSent([...new FormData(event.currentTarget)].map((entry) => entry.join('=')).join('&'))
  }
  return (
    <Group as="form" axis="column" onSubmit={send}>
      <Calendar label="Deadline" name="deadline" locale="en-US" today={TODAY} defaultValue="2026-12-29" />
      <Group>
        <Button type="submit">Send</Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        <Text quiet>{sent}</Text>
      </Group>
    </Group>
  )
}

export function Limits() {
  return (
    <Calendar
      label="Day of the call"
      locale="en-US"
      today={TODAY}
      min={TODAY}
      max="2027-02-12"
      isDisabled={(day) => isWeekend(day) || HOLIDAYS.has(day)}
      defaultValue="2026-12-29"
    />
  )
}

export function Languages() {
  return (
    <Group gap="pad">
      <Calendar label="Dzień wydania" locale="pl" today={TODAY} defaultValue="2026-12-15" />
      <Calendar label="発売日" locale="ja" today={TODAY} defaultValue="2026-12-15" />
    </Group>
  )
}

export function Extremes() {
  return (
    <Group gap="pad">
      <Calendar label="Nothing chosen" locale="en-US" today={TODAY} />
      <Calendar label="Out of use" locale="en-US" today={TODAY} defaultValue="2026-12-15" disabled />
      <Calendar range label="A single day" locale="en-GB" today={TODAY} defaultValue={['2026-12-23', '2026-12-23']} />
      <Calendar range label="Three months" locale="en-GB" today={TODAY} defaultValue={['2026-11-03', '2027-01-20']} />
    </Group>
  )
}
