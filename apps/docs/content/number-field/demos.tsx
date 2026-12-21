'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Text } from '@mattymroz/tessera/text'
import { Toggle } from '@mattymroz/tessera/toggle'
import Blend from 'lucide-react/icons/blend'
import Lock from 'lucide-react/icons/lock'
import LockOpen from 'lucide-react/icons/lock-open'
import RotateCw from 'lucide-react/icons/rotate-cw'
import Scan from 'lucide-react/icons/scan'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const RATIO = 16 / 9

export function Preview() {
  return (
    <>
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
      <Card>
        <CardHeader title="Print" level={3} />
        <div className="grid w-52 max-w-full auto-rows-[1fr] grid-cols-[1fr_auto] items-center gap-group">
          <Text>Copies</Text>
          <NumberField variant="stepper" stepLabels={['Fewer copies', 'More copies']} aria-label="Copies" min={1} max={99} defaultValue={2} />
          <Text>Text size</Text>
          <NumberField variant="arrows" stepLabels={['Smaller text', 'Larger text']} aria-label="Text size" unit="pt" min={6} max={72} defaultValue={12} />
          <Text>Scale</Text>
          <div className="justify-self-end">
            <NumberField variant="inline" aria-label="Scale" unit="%" min={10} max={400} defaultValue={100} />
          </div>
        </div>
      </Card>
    </>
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

export function Stepper() {
  return <NumberField variant="stepper" stepLabels={['Fewer', 'More']} aria-label="Copies" min={1} max={99} defaultValue={2} />
}

export function Arrows() {
  return <NumberField variant="arrows" stepLabels={['Smaller', 'Larger']} aria-label="Text size" unit="px" min={6} max={96} defaultValue={16} />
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
        <Text>Border</Text>
        <NumberField variant="inline" aria-label="Border" unit="px" min={0} max={64} defaultValue={12} />
      </div>
      <div className="flex items-baseline justify-between">
        <Text>Rotation</Text>
        <NumberField variant="inline" aria-label="Rotation" unit="°" min={0} max={360} defaultValue={90} />
      </div>
    </div>
  )
}

export function Panel() {
  const [width, setWidth] = useState(320)
  const [height, setHeight] = useState(180)
  const [locked, setLocked] = useState(true)
  return (
    <div className="grid w-56 grid-cols-[1fr_1fr_auto] items-center gap-inset">
      <NumberField size="md" align="end" aria-label="X" start="X" defaultValue={120} />
      <NumberField size="md" align="end" aria-label="Y" start="Y" defaultValue={48} />
      <span />
      <NumberField
        size="md"
        align="end"
        aria-label="Width"
        start="W"
        min={16}
        value={width}
        onValueChange={(next) => {
          setWidth(next)
          if (locked) setHeight(Math.round(next / RATIO))
        }}
      />
      <NumberField
        size="md"
        align="end"
        aria-label="Height"
        start="H"
        min={9}
        value={height}
        onValueChange={(next) => {
          setHeight(next)
          if (locked) setWidth(Math.round(next * RATIO))
        }}
      />
      <Toggle size="md" variant="glyph" aria-label="Keep the proportions" icon={locked ? <Lock /> : <LockOpen />} pressed={locked} onPressedChange={setLocked} />
      <NumberField size="md" align="end" aria-label="Rotation" start={<RotateCw />} unit="°" min={-180} max={180} defaultValue={0} />
      <NumberField size="md" align="end" aria-label="Corner radius" start={<Scan />} min={0} max={90} defaultValue={12} />
    </div>
  )
}

export function Counter() {
  return (
    <Card>
      <CardHeader title="Guests" level={3} description="A table for up to 12 people" />
      <NumberField variant="counter" size="xl" stepLabels={['Fewer guests', 'More guests']} aria-label="Guests" min={1} max={12} defaultValue={4} />
    </Card>
  )
}

export function Limits() {
  const [low, setLow] = useState(250)
  const [high, setHigh] = useState(900)
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-group">
      <NumberField aria-label="Lowest price" start="Min" unit="€" min={0} max={high} step={10} value={low} onValueChange={setLow} />
      <Text>–</Text>
      <NumberField aria-label="Highest price" start="Max" unit="€" min={low} max={2000} step={10} value={high} onValueChange={setHigh} />
    </div>
  )
}

export function Labelled() {
  return (
    <div className="w-80 max-w-full">
      <Field>
        <FieldLabel>Line height</FieldLabel>
        <FieldDescription>Times the size of the text.</FieldDescription>
        <NumberField variant="stepper" stepLabels={['Lower', 'Higher']} min={1} max={3} step={0.05} defaultValue={1.4} />
      </Field>
    </div>
  )
}

export function Sizes() {
  return SIZES.map((size) => <NumberField key={size} size={size} variant="stepper" stepLabels={['Fewer', 'More']} aria-label={`Copies, ${size}`} min={1} max={99} defaultValue={2} />)
}
