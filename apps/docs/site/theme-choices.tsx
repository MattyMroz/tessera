'use client'

import { Button } from '@mattymroz/tessera/button'
import { Slider } from '@mattymroz/tessera/slider'
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { Text } from '@mattymroz/tessera/text'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { isAccentColor, THEME_CONFIG, type Axis, type Choices } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useEffect, type ReactNode } from 'react'
import { OwnColor } from './pillars/color-own'

// ── Constants ─────────────────────────────────────────────────────────────────

const STILL = { 'data-size': 'lg', 'data-density': 'compact' } as const
const HEX = /^#[\da-f]{6}$/i
const remembered = { color: '#ff5c35' }

// ── Choices ───────────────────────────────────────────────────────────────────

type NamedAxis = { readonly axis: Axis; readonly name: string }

const SCALES: readonly NamedAxis[] = [
  { axis: 'corners', name: 'Corners' },
  { axis: 'density', name: 'Space in cards' },
  { axis: 'size', name: 'Size of controls' },
]

const VALUES: Partial<Readonly<Record<Axis, Readonly<Record<string, string>>>>> = {
  corners: { none: 'Square', sm: 'Small', md: 'Medium', lg: 'Large', full: 'Round' },
  size: { xs: '16 px', sm: '20 px', md: '24 px', lg: '28 px', xl: '36 px' },
  neutral: { k1: 'Violet', k2: 'Neutral', k3: 'Blue', k4: 'Deep' },
}

function valueName(axis: Axis, value: string): string {
  return VALUES[axis]?.[value] ?? value.charAt(0).toUpperCase() + value.slice(1)
}

const KINDS: readonly NamedAxis[] = [
  { axis: 'mode', name: 'Mode' },
  { axis: 'sliding', name: 'Sliding' },
  { axis: 'motion', name: 'Motion' },
]

const RARE: readonly NamedAxis[] = [
  { axis: 'curve', name: 'Curve of a corner' },
  { axis: 'neutral', name: 'Tint of black in the dark mode' },
]

const AXES: Readonly<Record<Axis, readonly string[]>> = THEME_CONFIG.axes

function isChoice<A extends Axis>(axis: A, value: string): value is Choices[A] {
  return AXES[axis].includes(value)
}

function accentName(accent: Choices['accent']): string {
  if (accent === 'contrast') return 'Black and white'
  return Object.hasOwn(ACCENT_COLORS, accent) ? valueName('accent', accent) : 'Your own'
}

function Choice({ name, note, children }: { readonly name: string; readonly note?: string | undefined; readonly children: ReactNode }) {
  return (
    <div className="flex max-w-full flex-col gap-inset">
      <div className="flex items-center justify-between gap-group">
        <Text variant="label">{name}</Text>
        {note !== undefined && (
          <span data-recipe="text" data-variant="value">
            {note}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

export function AccentChoice() {
  const { choices, setChoice } = useTheme(mangashift)
  const own = HEX.test(choices.accent) ? choices.accent : undefined
  const pick = (accent: string) => {
    if (isChoice('accent', accent) || isAccentColor(accent)) setChoice('accent', accent)
  }

  useEffect(() => {
    if (own !== undefined) remembered.color = own
  }, [own])

  return (
    <Choice name="Accent" note={accentName(choices.accent)}>
      <div className="max-w-70">
        <SwatchGroup aria-label="Accent" value={choices.accent} onValueChange={pick}>
          {Object.entries(ACCENT_COLORS).map(([accent, color]) => (
            <Swatch key={accent} value={accent} color={color} aria-label={accent} />
          ))}
        </SwatchGroup>
      </div>
      <OwnColor color={own ?? remembered.color} chosen={own !== undefined} onChoose={pick} />
    </Choice>
  )
}

export function ThemeChoices({ full }: { readonly full?: boolean }) {
  const { choices, setChoice, reset } = useTheme(mangashift)
  const pick = (axis: Axis, value: string) => {
    if (isChoice(axis, value)) setChoice(axis, value)
  }
  const idle = (axis: Axis) => axis === 'sliding' && choices.motion === 'off'

  return (
    <div {...STILL} className="flex w-full min-w-0 max-w-84 flex-col gap-card">
      <AccentChoice />
      {SCALES.map(({ axis, name }) => (
        <Slider
          key={axis}
          label={name}
          min={0}
          max={AXES[axis].length - 1}
          value={AXES[axis].indexOf(choices[axis])}
          onValueChange={(step) => pick(axis, AXES[axis][step] ?? '')}
          format={(step) => valueName(axis, AXES[axis][step] ?? '')}
        />
      ))}
      {(full ? [...KINDS, ...RARE] : KINDS).map(({ axis, name }) => (
        <Choice key={axis} name={name} note={idle(axis) ? 'Motion is off, so nothing slides' : undefined}>
          <ToggleGroup aria-label={name} value={choices[axis]} onValueChange={(value) => pick(axis, value)}>
            {AXES[axis].map((value) => (
              <ToggleGroupItem key={value} value={value} disabled={idle(axis)}>
                {valueName(axis, value)}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Choice>
      ))}
      <Button variant="soft" onClick={reset}>
        Back to the default look
      </Button>
    </div>
  )
}
