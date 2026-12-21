'use client'

import { Card } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const QUALITIES = ['Draft', 'Balanced', 'Best']
const PRICES = new Map([
  ['Draft', 'About 2 minutes, $0.10'],
  ['Balanced', 'About 5 minutes, $0.40'],
  ['Best', 'About 20 minutes, $2.10'],
])
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export function Preview() {
  return (
    <Card>
      <RadioGroup aria-label="Reading direction" defaultValue="right">
        <Radio value="right">Right to left</Radio>
        <Radio value="left">Left to right</Radio>
        <Radio value="down">Top to bottom</Radio>
        <Radio value="auto">As in the book</Radio>
      </RadioGroup>
    </Card>
  )
}

export function Column() {
  return (
    <RadioGroup aria-label="Quality" defaultValue="Balanced">
      {QUALITIES.map((quality) => (
        <Radio key={quality} value={quality}>
          {quality}
        </Radio>
      ))}
    </RadioGroup>
  )
}

export function Row() {
  return (
    <RadioGroup aria-label="Quality" defaultValue="Balanced">
      <div className="flex gap-card">
        {QUALITIES.map((quality) => (
          <Radio key={quality} value={quality}>
            {quality}
          </Radio>
        ))}
      </div>
    </RadioGroup>
  )
}

export function Hint() {
  return (
    <RadioGroup aria-label="Quality" defaultValue="Balanced">
      {QUALITIES.map((quality) => (
        <Radio key={quality} value={quality}>
          <span className="flex flex-col">
            {quality}
            <Text variant="description">{PRICES.get(quality)}</Text>
          </span>
        </Radio>
      ))}
    </RadioGroup>
  )
}

export function Controlled() {
  const [quality, setQuality] = useState('Balanced')
  return (
    <div className="w-full max-w-64">
      <Card>
        <RadioGroup aria-label="Quality" value={quality} onValueChange={setQuality}>
          {QUALITIES.map((name) => (
            <Radio key={name} value={name}>
              {name}
            </Radio>
          ))}
        </RadioGroup>
        <Text as="p" variant="description">
          {PRICES.get(quality)}
        </Text>
      </Card>
    </div>
  )
}

export function InField() {
  return (
    <div className="w-full max-w-72">
      <Card container>
        <Field>
          <FieldLabel>Who can comment</FieldLabel>
          <FieldDescription>You can change it at any time.</FieldDescription>
          <RadioGroup defaultValue="team">
            <Radio value="all">Everyone</Radio>
            <Radio value="team">My team</Radio>
            <Radio value="none" disabled>
              Nobody, on the paid plan
            </Radio>
          </RadioGroup>
        </Field>
      </Card>
    </div>
  )
}

export function Sizes() {
  return SIZES.map((size) => (
    <RadioGroup key={size} size={size} aria-label={`Quality, ${size}`} defaultValue="Best">
      {QUALITIES.map((quality) => (
        <Radio key={quality} value={quality}>
          {quality}
        </Radio>
      ))}
    </RadioGroup>
  ))
}
