'use client'

import { Calendar, CalendarRange, type CalendarSpan } from '@mattymroz/tessera/calendar'
import { Card } from '@mattymroz/tessera/card'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const LABELS = { previous: 'Previous', next: 'Next', choose: 'choose a month' }
const POLISH_LABELS = { previous: 'Poprzedni', next: 'Następny', choose: 'wybierz miesiąc' }
const TODAY = '2026-12-22'
const SATURDAY = 6
const SHORT = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' })

function shown(day: string): string {
  return SHORT.format(new Date(day))
}

function isWeekend(day: string): boolean {
  const weekday = new Date(day).getUTCDay()
  return weekday === 0 || weekday === SATURDAY
}

export function Preview() {
  return (
    <>
      <Card>
        <Calendar locale="en-US" labels={LABELS} today={TODAY} defaultValue="2026-12-10" />
      </Card>
      <Card>
        <CalendarRange locale="en-US" labels={LABELS} today={TODAY} defaultValue={['2026-12-09', '2026-12-24']} />
      </Card>
    </>
  )
}

export function One() {
  return <Calendar locale="en-US" labels={LABELS} today={TODAY} defaultValue="2026-12-10" />
}

export function Two() {
  return <CalendarRange locale="en-US" labels={LABELS} today={TODAY} months={2} defaultValue={['2026-12-23', '2027-01-06']} />
}

export function Weeks() {
  return <Calendar locale="en-GB" labels={LABELS} weekLabel="Wk" today={TODAY} defaultValue="2026-12-10" />
}

export function Delivery() {
  const [day, setDay] = useState('2026-12-28')
  return (
    <div className="w-75">
      <Card>
        <Calendar locale="en-US" labels={LABELS} today={TODAY} min={TODAY} max="2027-02-26" isDisabled={isWeekend} value={day} onValueChange={setDay} />
        <Text variant="description">{`Delivery on ${shown(day)}.`}</Text>
      </Card>
    </div>
  )
}

export function Trip() {
  const [trip, setTrip] = useState<CalendarSpan | null>(null)
  const [start, setStart] = useState<string | null>(null)
  const chosen = trip ? `${shown(trip[0])} to ${shown(trip[1])}.` : 'Choose the first day.'
  return (
    <Card>
      <CalendarRange months={2} locale="en-US" labels={LABELS} today={TODAY} value={trip} onValueChange={setTrip} onStartChange={setStart} />
      <Text variant="description">{start ? `From ${shown(start)}. Choose the last day.` : chosen}</Text>
    </Card>
  )
}

export function Languages() {
  return (
    <>
      <Calendar locale="pl" labels={POLISH_LABELS} today={TODAY} defaultValue="2026-12-24" />
      <div dir="rtl">
        <Calendar locale="ar-EG" labels={LABELS} today={TODAY} defaultValue="2026-12-24" />
      </div>
    </>
  )
}
