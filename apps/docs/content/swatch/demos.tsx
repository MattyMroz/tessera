'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { Text } from '@mattymroz/tessera/text'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { useState } from 'react'

const PAINTS = [
  { value: 'red', name: 'Red', color: ACCENT_COLORS.red },
  { value: 'amber', name: 'Amber', color: ACCENT_COLORS.amber },
  { value: 'green', name: 'Green', color: ACCENT_COLORS.green },
  { value: 'sky', name: 'Sky', color: ACCENT_COLORS.sky },
  { value: 'violet', name: 'Violet', color: ACCENT_COLORS.violet },
  { value: 'pink', name: 'Pink', color: ACCENT_COLORS.pink },
]

export function Preview() {
  const [value, setValue] = useState('sky')
  return (
    <div className="flex flex-col items-center gap-inset">
      <SwatchGroup aria-label="Color of the calendar" value={value} onValueChange={setValue} size="xl">
        {PAINTS.map(({ value, name, color }) => (
          <Swatch key={value} value={value} color={color} aria-label={name} />
        ))}
      </SwatchGroup>
      <Text variant="description">{PAINTS.find((paint) => paint.value === value)?.name}</Text>
    </div>
  )
}

export function Round() {
  return (
    <SwatchGroup aria-label="Color of the note" defaultValue="amber">
      {PAINTS.map(({ value, name, color }) => (
        <Swatch key={value} value={value} color={color} aria-label={name} />
      ))}
    </SwatchGroup>
  )
}

export function Square() {
  return (
    <SwatchGroup aria-label="Color of the page" shape="square" defaultValue="green">
      {PAINTS.map(({ value, name, color }) => (
        <Swatch key={value} value={value} color={color} aria-label={name} />
      ))}
    </SwatchGroup>
  )
}

export function Named() {
  const [value, setValue] = useState('violet')
  return (
    <div className="flex flex-col gap-inset">
      <Text variant="label">{`Color: ${PAINTS.find((paint) => paint.value === value)?.name ?? ''}`}</Text>
      <SwatchGroup aria-label="Color" value={value} onValueChange={setValue}>
        {PAINTS.map(({ value, name, color }) => (
          <Swatch key={value} value={value} color={color} aria-label={name} />
        ))}
      </SwatchGroup>
    </div>
  )
}

export function Labels() {
  return (
    <div className="w-full max-w-80">
      <Card>
        <CardHeader level={3} title="New label" />
        <div className="flex flex-col gap-card">
          <Field>
            <FieldLabel>Name</FieldLabel>
            <Input defaultValue="Needs a second read" />
          </Field>
          <SwatchGroup aria-label="Color of the label" defaultValue="red">
            {PAINTS.map(({ value, name, color }) => (
              <Swatch key={value} value={value} color={color} aria-label={name} />
            ))}
          </SwatchGroup>
        </div>
      </Card>
    </div>
  )
}

export function Accents() {
  return (
    <div className="max-w-70">
      <SwatchGroup aria-label="Accent" defaultValue="blue">
        {Object.entries(ACCENT_COLORS).map(([accent, color]) => (
          <Swatch key={accent} value={accent} color={color} aria-label={accent} />
        ))}
      </SwatchGroup>
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex flex-col items-center gap-group">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <SwatchGroup key={size} aria-label={`Size ${size}`} size={size} defaultValue="pink">
          {PAINTS.map(({ value, name, color }) => (
            <Swatch key={value} value={value} color={color} aria-label={name} />
          ))}
        </SwatchGroup>
      ))}
    </div>
  )
}
