'use client'

import { Calendar, CalendarRange } from '@mattymroz/tessera/calendar'
import { Edge, LONG } from '../edge'

const LABELS = { previous: 'Previous', next: 'Next', choose: 'choose a month' }
const TODAY = '2026-12-22'

export function CalendarEdge() {
  return (
    <Edge data-edge-component="calendar" title="Calendar">
      <Calendar size="xs" locale="en-US" labels={LABELS} aria-label="Extra small" today={TODAY} defaultValue="2026-12-22" />
      <Calendar size="xl" locale="en-US" labels={LABELS} aria-label="Extra large" today={TODAY} defaultValue="2026-12-31" />
      <Calendar locale="en-GB" labels={LABELS} aria-label="Week numbers" weekLabel={LONG} today={TODAY} defaultValue="2027-01-03" />
      <Calendar locale="uk" labels={LABELS} aria-label="Nothing chosen" today={TODAY} />
      <Calendar locale="en-US" labels={LABELS} aria-label="One day to choose" today={TODAY} min={TODAY} max={TODAY} />
      <Calendar locale="en-US" labels={LABELS} aria-label="Every day off" today={TODAY} isDisabled={() => true} />
      <Calendar locale="en-US" labels={LABELS} aria-label="A month of four weeks" defaultValue="2015-02-28" today={TODAY} />
      <CalendarRange locale="en-US" labels={LABELS} aria-label="One day of a range" today={TODAY} defaultValue={['2026-12-22', '2026-12-22']} />
      <CalendarRange locale="en-US" labels={LABELS} aria-label="A range over years" today={TODAY} defaultValue={['2025-11-03', '2028-02-29']} defaultMonth="2026-12" />
      <CalendarRange months={2} locale="en-US" labels={LABELS} aria-label="Two months" today={TODAY} defaultValue={['2026-12-26', '2027-01-03']} />
      <CalendarRange months={2} size="xl" locale="de" labels={LABELS} aria-label="Two extra large months with weeks" weekLabel="KW" today={TODAY} defaultValue={['2026-12-31', '2027-01-01']} />
    </Edge>
  )
}
