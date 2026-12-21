import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { NumberField } from '@mattymroz/tessera/number-field'
import RotateCw from 'lucide-react/icons/rotate-cw'
import { Edge, LONG } from '../edge'

const STEPS = ['Less', 'More'] as const

export function NumberFieldEdge() {
  return (
    <Edge data-edge-component="number-field" title="Number field">
      <NumberField size="xs" aria-label="Extra small" start="X" defaultValue={1} />
      <NumberField size="xl" aria-label="Extra large" start={<RotateCw />} unit="°" align="end" min={-180} max={180} defaultValue={-180} />
      <NumberField size="xs" variant="stepper" stepLabels={STEPS} aria-label="Extra small steps" min={0} max={9} defaultValue={0} />
      <NumberField size="xl" variant="stepper" stepLabels={STEPS} aria-label="Extra large steps" unit="px" min={0} max={999} defaultValue={999} />
      <NumberField size="xs" variant="arrows" stepLabels={STEPS} aria-label="Extra small arrows" min={0} max={9} defaultValue={1} />
      <NumberField size="xl" variant="arrows" stepLabels={STEPS} aria-label="Extra large arrows" unit="px" min={0} max={999} defaultValue={64} />
      <NumberField size="xs" variant="counter" stepLabels={STEPS} aria-label="Extra small counter" min={1} max={9} defaultValue={1} />
      <NumberField size="xl" variant="counter" stepLabels={STEPS} aria-label="Extra large counter" unit="pages" min={1} max={999} defaultValue={999} />
      <NumberField variant="inline" aria-label="Inline" unit="%" min={0} max={100} defaultValue={100} />
      <NumberField aria-label="Empty fill" unit="%" min={0} max={100} fill defaultValue={0} />
      <NumberField aria-label="Full fill" unit="%" min={0} max={100} fill defaultValue={100} />
      <NumberField aria-label="Disabled" start="W" unit="px" disabled defaultValue={320} />
      <NumberField variant="stepper" stepLabels={STEPS} aria-label="Disabled steps" min={0} max={9} disabled defaultValue={4} />
      <NumberField aria-label="Read only" start="H" readOnly defaultValue={180} />
      <NumberField aria-label="Invalid" aria-invalid start="Y" defaultValue={-1} />
      <NumberField aria-label="A long number" start={LONG} unit={LONG} defaultValue={123456789012} />
      <Field>
        <FieldLabel>{LONG}</FieldLabel>
        <NumberField variant="stepper" stepLabels={STEPS} min={0} max={3} step={0.0001} defaultValue={1.4142} />
      </Field>
    </Edge>
  )
}
