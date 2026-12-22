import { Button } from '@mattymroz/tessera/button'
import { DurationField } from '@mattymroz/tessera/duration-field'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Edge, LONG } from '../edge'

const HOUR = 3600
const STEPS = { variant: 'stepper', stepLabels: ['Less', 'More'] } as const
const EVERY_UNIT = ['day', 'hour', 'minute', 'second'] as const

export function DurationFieldEdge() {
  return (
    <Edge data-edge-component="duration-field" title="Duration field">
      <DurationField size="xs" aria-label="Extra small" locale="en" defaultValue={HOUR} />
      <DurationField size="sm" aria-label="Small" locale="en" defaultValue={HOUR} />
      <DurationField size="md" aria-label="Medium" locale="en" defaultValue={HOUR} />
      <DurationField aria-label="Large" locale="en" defaultValue={HOUR} />
      <DurationField size="xl" aria-label="Extra large" locale="en" defaultValue={HOUR} />
      <DurationField {...STEPS} size="xs" aria-label="Extra small with buttons" locale="en" defaultValue={HOUR} />
      <DurationField {...STEPS} aria-label="Large with buttons" locale="en" defaultValue={HOUR} />
      <DurationField {...STEPS} size="xl" aria-label="Extra large with buttons" locale="en" defaultValue={HOUR} />
      <DurationField aria-label="Every unit" locale="pl" units={EVERY_UNIT} max={HOUR * 24 * 999} defaultValue={HOUR * 24 * 365} />
      <DurationField aria-label="Only to read" locale="en" defaultValue={HOUR} readOnly />
      <DurationField {...STEPS} aria-label="Off" locale="en" defaultValue={HOUR} disabled />
      <DurationField aria-label="Wrong" locale="en" defaultValue={HOUR} aria-invalid />
      <div className="grid w-full">
        <DurationField aria-label="Many ready lengths" locale="en" presetsLabel="Usual lengths" presets={[900, 1800, 2700, HOUR, 5400, 2 * HOUR]} defaultValue={HOUR} />
      </div>
      <div dir="rtl">
        <DurationField {...STEPS} aria-label="From the right" locale="ar" defaultValue={HOUR} />
      </div>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <DurationField locale="en" defaultValue={HOUR} />
        <FieldError match>{LONG}</FieldError>
      </Field>
      <Input aria-label="Beside an input" defaultValue="Beside it" />
      <Button variant="soft">Beside it</Button>
    </Edge>
  )
}
