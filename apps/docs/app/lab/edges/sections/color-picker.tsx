import { ColorPicker } from '@mattymroz/tessera/color-picker'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { Edge } from '../edge'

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
const PALETTE = Object.entries(ACCENT_COLORS).map(([label, value]) => ({ label, value }))

export function ColorPickerEdge() {
  return (
    <Edge data-edge-component="color-picker" title="Color picker">
      <ColorPicker labels={LABELS} aria-label="Fill" defaultValue="#3b82f6" />
      <ColorPicker variant="button" labels={LABELS} aria-label="Stroke" defaultValue="rgb(59 130 246 / 0.4)" alpha />
      <ColorPicker variant="panel" labels={LABELS} aria-label="Accent" defaultValue="#3b82f6" alpha swatches={PALETTE} />
    </Edge>
  )
}
