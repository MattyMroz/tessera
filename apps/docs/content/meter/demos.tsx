'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { LevelField, Meter, type MeterLevel, type MeterPart } from '@mattymroz/tessera/meter'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { useId, useState } from 'react'

const gigabytes = (value: number) => `${value} GB`
const of = (value: string, max: string) => `${value} of ${max}`

const STORAGE: readonly MeterPart[] = [
  { label: 'Pages', value: 6.2 },
  { label: 'Fonts and models', value: 3.4 },
  { label: 'Exports', value: 1.9 },
  { label: 'Trash', value: 0.9 },
]

const LEVELS: readonly MeterLevel[] = [
  { from: 0, label: 'Plenty left' },
  { from: 70, label: 'Filling up', tone: 'warning' },
  { from: 90, label: 'Almost full', tone: 'danger' },
]

export function Preview() {
  return (
    <div className="w-104 max-w-full">
      <Card>
        <CardHeader level={2} title="Studio plan" description="Counted again on the 1st of January" action={<Button variant="soft">Upgrade</Button>} />
        <Meter label="Storage" parts={STORAGE} max={15} format={gigabytes} summary={of} />
        <Meter label="Translated pages" value={864} max={1000} levels={[{ from: 0, label: 'On track' }, { from: 800, label: 'Close to the limit', tone: 'warning' }]} />
        <Meter label="People" value={3} max={8} />
      </Card>
    </div>
  )
}

export function OneBar() {
  return (
    <div className="w-72 max-w-full">
      <Meter label="Storage" value={12.4} max={15} format={gigabytes} summary={of} />
    </div>
  )
}

export function Parts() {
  return (
    <div className="w-80 max-w-full">
      <Meter label="Storage" parts={STORAGE} max={15} format={gigabytes} summary={of} />
    </div>
  )
}

export function Inside() {
  return (
    <div className="flex w-72 max-w-full flex-col gap-group">
      <Meter layout="inside" label="Storage" value={12.4} max={15} format={gigabytes} />
      <Meter layout="inside" label="Memory" value={5.1} max={16} format={gigabytes} />
    </div>
  )
}

export function Levels() {
  const [used, setUsed] = useState(64)
  return (
    <div className="flex w-80 max-w-full flex-col gap-card">
      <Meter label="Disk" value={used} max={100} levels={LEVELS} format={(value) => `${value}%`} summary={(value) => value} />
      <Slider label="Used" min={0} max={100} value={used} onValueChange={setUsed} />
    </div>
  )
}

export function OverTheLimit() {
  return (
    <div className="w-80 max-w-full">
      <Card>
        <CardHeader level={3} title="Credits" />
        <Meter label="Used this month" value={1120} max={1000} levels={[{ from: 0, label: 'Included' }, { from: 1001, label: 'Over the plan', tone: 'danger' }]} />
        <Text as="p" variant="description">
          The 120 credits above the plan are billed on the 1st.
        </Text>
        <CardActions>
          <Button variant="soft">Set a limit</Button>
        </CardActions>
      </Card>
    </div>
  )
}

const cells = (value: number) => `${value / 4} cells`

export function Level() {
  const id = useId()
  return (
    <div className="flex w-56 max-w-full flex-col gap-group">
      <Text id={`${id}-motion`} variant="label">
        Divides in motion
      </Text>
      <LevelField aria-labelledby={`${id}-motion`} bars={8} defaultValue={3} stepLabels={['Less energy', 'More energy']} format={cells} />
      <Text id={`${id}-frame`} variant="label">
        Divides in one frame
      </Text>
      <LevelField aria-labelledby={`${id}-frame`} sliding="off" bars={8} defaultValue={7} stepLabels={['Less energy', 'More energy']} format={cells} />
    </div>
  )
}
