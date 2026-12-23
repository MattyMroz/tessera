import { Layer, LAYER_CONTENT } from '@mattymroz/tessera/blocks/layer'
import { Surface } from '@mattymroz/tessera/blocks/surface'

export function Preview() {
  return (
    <div style={{ contain: 'layout', inlineSize: 'var(--ts-layout-medium)', blockSize: 'var(--ts-layout-side)' }}>
      <Layer place="center" scrim />
      <Layer place="center">
        <div {...LAYER_CONTENT}>
          <Surface level="window" width="side">
            A window in the middle
          </Surface>
        </div>
      </Layer>
    </div>
  )
}
