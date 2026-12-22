'use client'

import { LevelField, Meter } from '@mattymroz/tessera/meter'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const PARTS = [
  { label: 'A', value: 60 },
  { label: LONG, value: 30 },
  { label: 'Almost nothing', value: 0.1 },
  { label: 'Nothing', value: 0 },
  { label: 'Fifth', value: 5 },
  { label: 'Sixth', value: 4, tone: 'success' },
] as const
const FULL = [
  { label: 'First', value: 80 },
  { label: 'Second', value: 40 },
  { label: 'Third', value: 10 },
] as const
const LEVELS = [
  { from: 0, label: 'Fine' },
  { from: 50, label: LONG, tone: 'warning' },
] as const

const long = (value: number): string => `${value} ${LONG}`

export function MeterEdge() {
  return (
    <Edge data-edge-component="meter" title="Meter">
      {SIZES.map((size) => (
        <div key={size} className="flex w-full flex-col gap-group">
          <Meter size={size} label={size} value={64} max={100} levels={LEVELS} />
          <Meter size={size} layout="inside" label={size} value={64} max={100} levels={[{ from: 0, label: 'Fine', tone: 'success' }]} />
          <Meter size={size} label="A" parts={PARTS} max={120} />
          <LevelField size={size} aria-label={`Level ${size}`} bars={8} defaultValue={9} stepLabels={['Less', 'More']} format={String} />
        </div>
      ))}
      <div className="w-full">
        <Meter label={LONG} value={40} max={100} format={long} levels={[{ from: 0, label: LONG, tone: 'danger' }]} />
      </div>
      <div className="w-full">
        <Meter layout="inside" label={LONG} value={40} max={100} format={long} levels={[{ from: 0, label: LONG }]} />
      </div>
      <div className="w-full">
        <Meter label="More than there is" parts={FULL} max={100} />
      </div>
      <div className="flex w-full flex-col gap-group">
        <Meter aria-label="Nothing" value={0} max={100} />
        <Meter aria-label="Almost nothing" value={0.5} max={100} />
        <Meter aria-label="Almost everything" value={99.5} max={100} />
        <Meter aria-label="Everything" value={100} max={100} />
      </div>
      <LevelField aria-label="Empty level" bars={8} stepLabels={['Less', 'More']} format={String} />
      <LevelField aria-label="Full level" bars={8} defaultValue={32} stepLabels={['Less', 'More']} format={String} />
      <LevelField aria-label="Disabled level" disabled bars={8} defaultValue={14} stepLabels={['Less', 'More']} format={String} />
    </Edge>
  )
}
