'use client'

import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { THEME_CONFIG, type Axis, type Choices } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { OptionSwitch } from './option-switch'

const AXES: Readonly<Record<Axis, readonly string[]>> = THEME_CONFIG.axes

function isChoice<A extends Axis>(axis: A, value: string): value is Choices[A] {
  return AXES[axis].includes(value)
}

export type AxisChoiceProps<A extends Axis> = { readonly axis: A; readonly label: string; readonly titles: Readonly<Record<Choices[A], string>> }

export function AxisChoice<A extends Axis>({ axis, label, titles }: AxisChoiceProps<A>) {
  const { choices, setChoice } = useTheme(mangashift)
  return <OptionSwitch label={label} options={titles} value={choices[axis]} onValueChange={(value) => isChoice(axis, value) && setChoice(axis, value)} />
}
