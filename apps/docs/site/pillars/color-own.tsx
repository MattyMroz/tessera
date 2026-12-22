'use client'

import { ColorPicker } from '@mattymroz/tessera/color-picker'
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { isAccentColor, THEME_CONFIG, type AccentColor, type Choices, type NamedAccent } from '@mattymroz/tessera/theme/theme'

// ── Constants ─────────────────────────────────────────────────────────────────

export const FIRST_OWN: AccentColor = '#ff7a6b'

const LABELS = {
  open: 'Your own color',
  value: 'Color value',
  saturation: 'Saturation',
  brightness: 'Brightness',
  hue: 'Hue',
  opacity: 'Opacity',
  eyedropper: 'Pick a color from the screen',
  swatches: 'Palette',
  format: 'Notation',
}

const ROWS_OF_SEVEN = 'grid w-52'
const ONE_ROW = 'grid w-52 @[39.25rem]:w-157'

// ── Paint ─────────────────────────────────────────────────────────────────────

const BETWEEN_PAINTS = 50
const stroke: { timer?: number | undefined; color: string } = { color: '' }

function paintSoon(element: HTMLElement, color: string): void {
  stroke.color = color
  stroke.timer ??= window.setTimeout(() => {
    stroke.timer = undefined
    element.style.setProperty(THEME_CONFIG.accentInput, stroke.color)
  }, BETWEEN_PAINTS)
}

function stopPainting(): void {
  window.clearTimeout(stroke.timer)
  stroke.timer = undefined
}

// ── Accents ───────────────────────────────────────────────────────────────────

export function isNamedAccent(accent: string): accent is NamedAccent {
  return Object.hasOwn(ACCENT_COLORS, accent)
}

export type OwnDotProps = {
  readonly color: string
  readonly chosen: boolean
  readonly painted: () => HTMLElement | null
  readonly onChoose: (color: AccentColor) => void
}

export function OwnDot({ color, chosen, painted, onChoose }: OwnDotProps) {
  const choose = (next: string) => {
    stopPainting()
    if (isAccentColor(next)) onChoose(next)
  }
  const paint = (next: string) => {
    const element = painted()
    if (element) paintSoon(element, next)
  }
  return (
    <ColorPicker
      variant="button"
      aria-label="Your own color"
      labels={LABELS}
      formats={['hex']}
      selected={chosen}
      value={color}
      onOpenChange={(open) => open && choose(color)}
      onValueChange={paint}
      onValueCommit={choose}
    />
  )
}

export type AccentRowProps = Pick<OwnDotProps, 'painted'> & {
  readonly label: string
  readonly accent: Choices['accent']
  readonly own: string
  readonly wide?: boolean
  readonly onChoose: (accent: NamedAccent | AccentColor) => void
}

export function AccentRow({ label, accent, own, wide, painted, onChoose }: AccentRowProps) {
  const named = isNamedAccent(accent)
  return (
    <div data-size="lg" data-density="compact" className={wide ? ONE_ROW : ROWS_OF_SEVEN}>
      <div className="col-start-1 row-start-1">
        <SwatchGroup aria-label={label} value={named ? accent : ''} onValueChange={(name) => isNamedAccent(name) && onChoose(name)}>
          {Object.entries(ACCENT_COLORS).map(([name, color]) => (
            <Swatch key={name} value={name} color={color} aria-label={name} />
          ))}
        </SwatchGroup>
      </div>
      <div className="col-start-1 row-start-1 self-end justify-self-end">
        <OwnDot color={own} chosen={!named} painted={painted} onChoose={onChoose} />
      </div>
    </div>
  )
}
