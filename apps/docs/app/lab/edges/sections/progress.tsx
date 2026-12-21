'use client'

import { Progress } from '@mattymroz/tessera/progress'
import { Edge, LONG } from '../edge'

const STEPS = 24

const percent = (value: number): string => `${value}%`
const long = (value: number): string => `${value} ${LONG}`

export function ProgressEdge() {
  return (
    <Edge data-edge-component="progress" title="Progress">
      <div className="w-full">
        <Progress size="xs" label="A" value={0} max={100} format={percent} />
      </div>
      <div className="w-full">
        <Progress size="xl" tone="success" label={LONG} value={100} max={100} format={percent} />
      </div>
      <div className="w-full">
        <Progress label={LONG} value={40} max={100} format={long} />
      </div>
      <div className="w-full">
        <Progress layout="beside" tone="danger" label={LONG} value={40} max={100} format={long} />
      </div>
      <div className="w-full">
        <Progress label="Many steps" value={7} max={STEPS} segments={STEPS} />
      </div>
      <div className="w-full">
        <Progress aria-label="Unknown length" value={null} max={100} />
      </div>
    </Edge>
  )
}
