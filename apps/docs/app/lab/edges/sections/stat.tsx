import { Stat } from '@mattymroz/tessera/stat'
import { Edge, LONG } from '../edge'

export function StatEdge() {
  return (
    <Edge data-edge-component="stat" title="Stat">
      <Stat size="xs" label="A" value={1} />
      <Stat size="xl" label={LONG} value={12480993.5} unit="EUR" change={{ way: 'down', text: LONG }} note={LONG} />
      <Stat label="Not known" value={null} empty={LONG} />
    </Edge>
  )
}
