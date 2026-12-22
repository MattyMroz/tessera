'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { ColorPicker } from '@mattymroz/tessera/color-picker'
import { DateField } from '@mattymroz/tessera/date-field'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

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
const DATE_LABELS = { open: 'Open the calendar', previous: 'Previous', next: 'Next', choose: 'choose a month' }
const PALETTE = [
  { value: '#ef4444', label: 'Red' },
  { value: '#f97316', label: 'Orange' },
  { value: '#eab308', label: 'Yellow' },
  { value: '#22c55e', label: 'Green' },
  { value: '#14b8a6', label: 'Teal' },
  { value: '#0ea5e9', label: 'Sky' },
  { value: '#3b82f6', label: 'Blue' },
  { value: '#8b5cf6', label: 'Violet' },
  { value: '#ec4899', label: 'Pink' },
  { value: '#737373', label: 'Gray' },
]
const READY = 7
const RECENT = 10

export function Preview() {
  const [fill, setFill] = useState('#3b82f6')
  return (
    <>
      <div className="grid min-w-0">
        <Card>
          <ColorPicker variant="panel" aria-label="Fill" labels={LABELS} value={fill} onValueChange={setFill} swatches={PALETTE} alpha />
        </Card>
      </div>
      <div className="w-60">
        <Card>
          <CardHeader level={3} title="Bubble" />
          <Field>
            <FieldLabel>Fill</FieldLabel>
            <ColorPicker labels={LABELS} value={fill} onValueChange={setFill} swatches={PALETTE} alpha />
          </Field>
          <Field>
            <FieldLabel>Outline</FieldLabel>
            <ColorPicker labels={LABELS} defaultValue="#171717" swatches={PALETTE} />
          </Field>
          <Field>
            <FieldLabel>Shadow</FieldLabel>
            <ColorPicker labels={LABELS} defaultValue="#00000040" swatches={PALETTE} alpha />
          </Field>
        </Card>
      </div>
    </>
  )
}

export function Inline() {
  return (
    <div className="w-60">
      <ColorPicker aria-label="Fill" labels={LABELS} defaultValue="#3b82f6" swatches={PALETTE} alpha />
    </div>
  )
}

export function Dot() {
  return <ColorPicker variant="button" aria-label="Fill" labels={LABELS} defaultValue="#3b82f6" swatches={PALETTE} alpha />
}

export function Open() {
  return <ColorPicker variant="panel" aria-label="Fill" labels={LABELS} defaultValue="#3b82f6" swatches={PALETTE} alpha />
}

export function Accent() {
  const [own, setOwn] = useState('#c026d3')
  const [accent, setAccent] = useState('#22c55e')
  const ready = PALETTE.some(({ value }) => value === accent)
  return (
    <div className="flex flex-col items-center gap-group">
      <div className="flex items-center">
        <SwatchGroup aria-label="Accent" value={ready ? accent : ''} onValueChange={setAccent}>
          {PALETTE.slice(0, READY).map(({ value, label }) => (
            <Swatch key={value} value={value} color={value} aria-label={label} />
          ))}
        </SwatchGroup>
        <ColorPicker
          variant="button"
          aria-label="Your own accent"
          labels={LABELS}
          formats={['hex']}
          selected={!ready}
          value={own}
          onOpenChange={(open) => open && setAccent(own)}
          onValueChange={(color) => {
            setOwn(color)
            setAccent(color)
          }}
        />
      </div>
      <Text variant="description">{`The accent is ${accent}`}</Text>
    </div>
  )
}

export function Recent() {
  const [recent, setRecent] = useState(['#fde68a', '#a7f3d0', '#bfdbfe'])
  const remember = (color: string) => setRecent([color, ...recent.filter((known) => known !== color)].slice(0, RECENT))
  return (
    <div className="w-60">
      <Field>
        <FieldLabel>Highlight</FieldLabel>
        <ColorPicker labels={LABELS} defaultValue="#fde68a" formats={['hex']} onValueCommit={remember} swatches={recent.map((color) => ({ value: color, label: color }))} />
      </Field>
    </div>
  )
}

export function Form() {
  const [saved, setSaved] = useState('nothing yet')
  const [color, setColor] = useState('')
  return (
    <form
      noValidate
      className="flex w-80 flex-col gap-group"
      onSubmit={(event) => {
        event.preventDefault()
        setSaved([...new FormData(event.currentTarget).values()].join(', '))
      }}
    >
      <Card>
        <Field name="brand" invalid={color === ''}>
          <FieldLabel>Brand color</FieldLabel>
          <FieldDescription>Paste any CSS color, then press Enter.</FieldDescription>
          <ColorPicker labels={LABELS} placeholder="#rrggbb" value={color} onValueChange={setColor} formats={['oklch', 'hex']} />
          {color === '' && <FieldError match>Pick a color.</FieldError>}
        </Field>
        <Field name="since">
          <FieldLabel>Valid from</FieldLabel>
          <DateField locale="en-US" labels={DATE_LABELS} defaultValue="2027-01-01" />
        </Field>
        <Text variant="description">{`Sent: ${saved}`}</Text>
        <CardActions>
          <Button type="submit" variant="solid">
            Save
          </Button>
        </CardActions>
      </Card>
    </form>
  )
}
