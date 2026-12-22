'use client'

import { Text } from '@mattymroz/tessera/text'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { THEME_CONFIG, type Axis, type Choices } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'

const AXES: Readonly<Record<Axis, readonly string[]>> = THEME_CONFIG.axes

function isChoice<A extends Axis>(axis: A, value: string): value is Choices[A] {
  return AXES[axis].includes(value)
}

export type AxisChoiceProps<A extends Axis> = { readonly axis: A; readonly label: string; readonly titles: Readonly<Record<Choices[A], string>> }

export function AxisChoice<A extends Axis>({ axis, label, titles }: AxisChoiceProps<A>) {
  const { choices, setChoice } = useTheme(mangashift)
  return (
    <div className="flex max-w-full flex-col items-start gap-inset">
      <Text variant="label">{label}</Text>
      <ToggleGroup aria-label={label} value={choices[axis]} onValueChange={(value) => isChoice(axis, value) && setChoice(axis, value)}>
        {Object.entries<string>(titles).map(([value, title]) => (
          <ToggleGroupItem key={value} value={value}>
            {title}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
