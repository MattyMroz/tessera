'use client'

import { Button } from '@mattymroz/tessera/button'
import { ProgressRing } from '@mattymroz/tessera/progress-ring'
import Check from 'lucide-react/icons/check'
import { Edge, LONG } from '../edge'

const percent = (value: number): string => `${value}%`

export function ProgressRingEdge() {
  return (
    <Edge data-edge-component="progress-ring" title="Progress ring">
      <ProgressRing size="xs" aria-label="Not started" value={0} max={100} />
      <ProgressRing size="xl" tone="success" icon={<Check />} aria-label="Finished" value={100} max={100} />
      <ProgressRing aria-label="Unknown length" value={null} max={100} />
      <ProgressRing size="xs" layout="inside" aria-label="The longest value in the smallest ring" value={100} max={100} format={percent} />
      <ProgressRing size="xl" layout="inside" aria-label="Almost finished" value={99} max={100} format={percent} />
      <Button variant="soft" icon={<ProgressRing size="xs" aria-label="Exporting" value={40} max={100} />}>
        {LONG}
      </Button>
    </Edge>
  )
}
