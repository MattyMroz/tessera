import { Counter } from '@mattymroz/tessera/counter'
import { Edge } from '../edge'

export function CounterEdge() {
  return (
    <Edge data-edge-component="counter" title="Counter">
      <Counter value={0} />
      <Counter value={-12480993.5} />
      <Counter value={999999999999999} />
    </Edge>
  )
}
