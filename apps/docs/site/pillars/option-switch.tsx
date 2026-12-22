'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'

const MOST_SEGMENTS = 4

export type OptionSwitchProps = {
  readonly label: string
  readonly options: Readonly<Record<string, string>>
  readonly value: string
  readonly onValueChange: (value: string) => void
}

export function OptionSwitch({ label, options, value, onValueChange }: OptionSwitchProps) {
  const entries = Object.entries(options)
  if (entries.length > MOST_SEGMENTS) {
    return (
      <div className="w-72 max-w-full">
        <Slider
          label={label}
          min={0}
          max={entries.length - 1}
          value={entries.findIndex(([option]) => option === value)}
          onValueChange={(step) => onValueChange(entries[step]?.[0] ?? value)}
          format={(step) => entries[step]?.[1] ?? ''}
        />
      </div>
    )
  }
  return (
    <div className="flex max-w-full flex-col items-start gap-inset">
      <Text variant="label">{label}</Text>
      <ToggleGroup aria-label={label} value={value} onValueChange={onValueChange}>
        {entries.map(([option, title]) => (
          <ToggleGroupItem key={option} value={option}>
            {title}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
