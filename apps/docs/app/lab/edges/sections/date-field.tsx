'use client'

import { DateField, DateRangeField } from '@mattymroz/tessera/date-field'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Edge, LONG } from '../edge'

const LABELS = { open: 'Open the calendar', previous: 'Previous', next: 'Next', choose: 'choose a month' }
const RANGE_LABELS = { ...LABELS, from: 'From', to: 'To' }
const DAY = { locale: 'en-US', labels: LABELS, today: '2026-12-22' } as const
const RANGE = { locale: 'en-US', labels: RANGE_LABELS, today: '2026-12-22' } as const
const CENTURY = ['1999-09-28', '2099-09-28'] as const

export function DateFieldEdge() {
  return (
    <Edge data-edge-component="date-field" title="Date field">
      <DateField {...DAY} size="xs" aria-label="Extra small" defaultValue="2026-12-24" />
      <DateField {...DAY} size="xl" aria-label="Extra large" defaultValue="2026-12-24" />
      <DateField {...DAY} aria-label="Empty" />
      <DateField {...DAY} locale="pl" aria-label="Empty in Polish" />
      <DateField {...DAY} locale="ja" aria-label="Empty in Japanese" timeLabel="Time" />
      <DateField {...DAY} aria-label="Disabled" disabled defaultValue="2026-12-24" />
      <DateField {...DAY} aria-label="Read only" readOnly defaultValue="2026-12-24" />
      <DateField {...DAY} aria-label="Before the first day" min="2027-01-01" defaultValue="2026-12-24" />
      <DateField {...DAY} size="xl" aria-label="Extra large with a time" timeLabel="Time" defaultValue="2026-12-24T22:48" />
      <DateRangeField {...RANGE} aria-label="Range" defaultValue={['2026-12-24', '2027-01-06']} />
      <DateRangeField {...RANGE} size="xl" aria-label="Extra large range" />
      <DateField {...DAY} variant="button" size="xs" aria-label="Extra small button" placeholder="Day" />
      <DateField {...DAY} variant="button" size="xl" aria-label="Extra large button" placeholder={LONG} />
      <DateRangeField {...RANGE} variant="button" size="xl" aria-label="Extra large button with a range" placeholder={LONG} defaultValue={CENTURY} />
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <DateRangeField {...RANGE} defaultValue={['2026-12-24', '2027-01-06']} />
        <FieldError match>{LONG}</FieldError>
      </Field>
    </Edge>
  )
}
