import { ColorPicker } from '@mattymroz/tessera/color-picker'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { Edge, LONG } from '../edge'

const LABELS = {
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
const LONGEST = 'oklch(62.31% 0.1881 259.81 / 0.85)'
const ACCENTS = Object.entries(ACCENT_COLORS).map(([label, value]) => ({ label, value }))
const HUNDRED = Array.from({ length: 100 }, (_, index) => ({ label: `Shade ${index + 1}`, value: `hsl(${index * 3.6} 80% 55%)` }))

export function ColorPickerEdge() {
  return (
    <Edge data-edge-component="color-picker" title="Color picker">
      <ColorPicker size="xs" labels={LABELS} aria-label="Extra small" defaultValue="#fff" />
      <ColorPicker size="xl" labels={LABELS} aria-label="Extra large" defaultValue="#000" />
      <ColorPicker labels={LABELS} aria-label="The longest value" defaultValue={LONGEST} alpha />
      <ColorPicker labels={LABELS} aria-label="A name instead of a value" defaultValue="rebeccapurple" />
      <ColorPicker labels={LABELS} aria-label="No color" placeholder={LONG} />
      <ColorPicker labels={LABELS} aria-label="Disabled" defaultValue="#ec4899" disabled />
      <ColorPicker labels={LABELS} aria-label="Read only" defaultValue="#ec4899" readOnly />
      <ColorPicker labels={LABELS} aria-label="Invalid" defaultValue="#ec4899" aria-invalid />
      <ColorPicker variant="button" size="xs" labels={LABELS} aria-label="Extra small button" defaultValue="#ec4899" />
      <ColorPicker variant="button" size="xl" labels={LABELS} aria-label="Extra large button" defaultValue="#ec489955" alpha swatches={HUNDRED} />
      <ColorPicker variant="button" labels={LABELS} aria-label="Button without a color" />
      <ColorPicker variant="button" labels={LABELS} aria-label="Disabled button" defaultValue="#ec4899" disabled />
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <ColorPicker labels={LABELS} defaultValue={LONGEST} alpha swatches={ACCENTS} />
        <FieldError match>{LONG}</FieldError>
      </Field>
      <ColorPicker variant="panel" size="xs" labels={LABELS} aria-label="Extra small panel" defaultValue="#ffffff" />
      <ColorPicker variant="panel" size="xl" labels={LABELS} aria-label="Extra large panel" defaultValue="#000000" formats={['hex']} />
      <ColorPicker variant="panel" labels={LABELS} aria-label="A hundred swatches" defaultValue={LONGEST} alpha swatches={HUNDRED} />
      <ColorPicker variant="panel" labels={LABELS} aria-label="Disabled panel" defaultValue="#3b82f6" alpha swatches={ACCENTS} disabled />
    </Edge>
  )
}
