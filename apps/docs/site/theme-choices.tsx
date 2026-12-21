'use client'

import { Button } from '@mattymroz/tessera/button'
import { Slider } from '@mattymroz/tessera/slider'
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { Text } from '@mattymroz/tessera/text'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { THEME_CONFIG, type Axis, type Choices } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import type { ReactNode } from 'react'

// ── Choices ───────────────────────────────────────────────────────────────────

type NamedAxis = { readonly axis: Axis; readonly name: string }

const SCALES: readonly NamedAxis[] = [
  { axis: 'corners', name: 'Corners' },
  { axis: 'density', name: 'Space in cards' },
  { axis: 'size', name: 'Size of controls' },
]

const KINDS: readonly NamedAxis[] = [
  { axis: 'mode', name: 'Mode' },
  { axis: 'sliding', name: 'Sliding' },
  { axis: 'motion', name: 'Motion' },
]

const RARE: readonly NamedAxis[] = [
  { axis: 'curve', name: 'Curve of a corner' },
  { axis: 'neutral', name: 'Black in the dark mode' },
]

const AXES: Readonly<Record<Axis, readonly string[]>> = THEME_CONFIG.axes

function isChoice<A extends Axis>(axis: A, value: string): value is Choices[A] {
  return AXES[axis].includes(value)
}

function Choice({ name, children }: { readonly name: string; readonly children: ReactNode }) {
  return (
    <div className="flex max-w-full flex-col items-start gap-inset">
      <Text variant="label">{name}</Text>
      {children}
    </div>
  )
}

export function ThemeChoices({ full }: { readonly full?: boolean }) {
  const { choices, setChoice, reset } = useTheme(mangashift)
  const pick = (axis: Axis, value: string) => {
    if (isChoice(axis, value)) setChoice(axis, value)
  }

  return (
    <div className="flex min-w-0 flex-col items-start gap-card">
      <Choice name={`Accent: ${choices.accent}`}>
        <SwatchGroup aria-label="Accent" value={choices.accent} onValueChange={(value) => pick('accent', value)}>
          {Object.entries(ACCENT_COLORS).map(([accent, color]) => (
            <Swatch key={accent} value={accent} color={color} aria-label={accent} />
          ))}
        </SwatchGroup>
      </Choice>
      {SCALES.map(({ axis, name }) => (
        <div key={axis} className="w-full max-w-80">
          <Slider
            label={name}
            min={0}
            max={AXES[axis].length - 1}
            value={AXES[axis].indexOf(choices[axis])}
            onValueChange={(step) => pick(axis, AXES[axis][step] ?? '')}
            format={(step) => AXES[axis][step] ?? ''}
          />
        </div>
      ))}
      {(full ? [...KINDS, ...RARE] : KINDS).map(({ axis, name }) => (
        <Choice key={axis} name={name}>
          <ToggleGroup aria-label={name} value={choices[axis]} onValueChange={(value) => pick(axis, value)}>
            {AXES[axis].map((value) => (
              <ToggleGroupItem key={value} value={value}>
                {value}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Choice>
      ))}
      <Button onClick={reset}>Back to the default look</Button>
    </div>
  )
}
