'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Text } from '@mattymroz/tessera/text'
import Blend from 'lucide-react/icons/blend'
import RotateCw from 'lucide-react/icons/rotate-cw'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const RATIO = 16 / 9

export function Preview() {
  return (
    <Card>
      <CardHeader title="Rectangle" level={3} />
      <div className="grid w-64 max-w-full grid-cols-2 gap-group">
        <NumberField aria-label="X" start="X" defaultValue={120} />
        <NumberField aria-label="Y" start="Y" defaultValue={48} />
        <NumberField aria-label="Width" start="W" min={1} defaultValue={320} />
        <NumberField aria-label="Height" start="H" min={1} defaultValue={180} />
        <NumberField aria-label="Rotation" start={<RotateCw />} unit="°" min={-180} max={180} defaultValue={0} />
        <NumberField aria-label="Opacity" start={<Blend />} unit="%" min={0} max={100} fill defaultValue={80} />
      </div>
    </Card>
  )
}

export function Plain() {
  return (
    <div className="grid w-64 grid-cols-2 gap-group">
      <NumberField aria-label="Width" start="W" unit="px" min={1} defaultValue={320} />
      <NumberField aria-label="Height" start="H" unit="px" min={1} defaultValue={180} />
    </div>
  )
}

export function Filled() {
  return (
    <div className="grid w-64 grid-cols-2 gap-group">
      <NumberField aria-label="Opacity" start={<Blend />} unit="%" min={0} max={100} fill defaultValue={80} />
      <NumberField aria-label="Rotation" start={<RotateCw />} unit="°" min={0} max={360} fill defaultValue={90} />
    </div>
  )
}

export function Inline() {
  return (
    <div className="flex w-64 flex-col gap-group">
      <div className="flex items-baseline justify-between">
        <Text>Opacity</Text>
        <NumberField variant="inline" aria-label="Opacity" unit="%" min={0} max={100} defaultValue={80} />
      </div>
      <div className="flex items-baseline justify-between">
        <Text>Rotation</Text>
        <NumberField variant="inline" aria-label="Rotation" unit="°" min={0} max={360} defaultValue={90} />
      </div>
    </div>
  )
}

export function Proportions() {
  const [width, setWidth] = useState(320)
  return (
    <div className="grid w-64 grid-cols-2 gap-group">
      <NumberField aria-label="Width" start="W" unit="px" min={16} value={width} onValueChange={setWidth} />
      <NumberField aria-label="Height" start="H" unit="px" min={9} value={Math.round(width / RATIO)} onValueChange={(height) => setWidth(Math.round(height * RATIO))} />
    </div>
  )
}

export function Labelled() {
  return (
    <div className="w-80 max-w-full">
      <Field>
        <FieldLabel>Line height</FieldLabel>
        <FieldDescription>Times the size of the text.</FieldDescription>
        <NumberField unit="×" min={1} max={3} step={0.05} defaultValue={1.4} />
      </Field>
    </div>
  )
}

export function Sizes() {
  return SIZES.map((size) => <NumberField key={size} size={size} aria-label={`Width, ${size}`} start="W" unit="px" min={1} max={9999} defaultValue={320} />)
}
