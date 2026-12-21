'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { ProgressRing } from '@mattymroz/tessera/progress-ring'
import { Text } from '@mattymroz/tessera/text'
import ArrowDown from 'lucide-react/icons/arrow-down'
import Check from 'lucide-react/icons/check'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const STEPS = 5

const percent = (value: number) => `${value}%`
const steps = (value: number) => `${value}/${STEPS}`

export function Preview() {
  return (
    <>
      <ProgressRing size="xl" layout="inside" aria-label="Storage used" value={64} max={100} format={percent} />
      <ProgressRing size="xl" layout="inside" aria-label="Chapters translated" value={3} max={STEPS} format={steps} />
      <ProgressRing size="xl" aria-label="Downloading page 12" value={40} max={100} format={percent} icon={<ArrowDown />} />
      <ProgressRing size="xl" aria-label="Looking for updates" value={null} max={100} />
    </>
  )
}

export function Inside() {
  return <ProgressRing layout="inside" aria-label="Storage used" value={64} max={100} format={percent} />
}

export function Icon() {
  return (
    <>
      <ProgressRing aria-label="Downloading page 12" value={40} max={100} format={percent} icon={<ArrowDown />} />
      <ProgressRing tone="success" aria-label="Page 11 downloaded" value={100} max={100} format={percent} icon={<Check />} />
    </>
  )
}

export function Alone() {
  return (
    <div className="flex items-center gap-group">
      <ProgressRing size="xs" aria-label="Tasks done" value={3} max={STEPS} format={steps} />
      <Text>3 of 5 tasks</Text>
    </div>
  )
}

export function Sizes() {
  return SIZES.map((size) => (
    <div key={size} className="flex flex-col items-center gap-group">
      <ProgressRing size={size} layout="inside" aria-label="Storage used" value={64} max={100} format={percent} />
      <ProgressRing size={size} aria-label="Storage used" value={64} max={100} format={percent} icon={<ArrowDown />} />
    </div>
  ))
}

export function Steps() {
  const [done, setDone] = useState(2)
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-card">
        <ProgressRing layout="inside" aria-label="Setup" value={done} max={STEPS} format={steps} />
        <div className="flex gap-inset">
          <Button variant="solid" disabled={done === STEPS} onClick={() => setDone(done + 1)}>
            Next step
          </Button>
          <Button disabled={done === 0} onClick={() => setDone(done - 1)}>
            Back
          </Button>
        </div>
      </div>
    </Card>
  )
}
