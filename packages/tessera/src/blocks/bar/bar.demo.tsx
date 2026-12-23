import { Bar } from '@mattymroz/tessera/blocks/bar'
import { Surface } from '@mattymroz/tessera/blocks/surface'

const QUARTERS = [0, 0.25, 0.5, 0.75, 1]
const STORAGE = [0.45, 0.2, 0.1]

export function Preview() {
  return (
    <Surface level="card" width="narrow">
      <Bar look="rail" to={0.35} />
      <Bar look="rail" to={0.62} parts={10} />
      <Bar look="rail" parts={STORAGE} />
      <Bar look="rail" unknown />
      <Bar look="well" to={0} />
      <Bar look="well" to={0.5} dots={QUARTERS} />
      <Bar look="well" from={0.25} to={0.75} gripStart={<span />} />
      <Bar look="well" to={1} />
    </Surface>
  )
}
