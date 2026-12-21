import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { Edge } from '../edge'

export function SwatchEdge() {
  return (
    <Edge data-edge-component="swatch" title="Swatch">
      <SwatchGroup aria-label="One color" size="xs" defaultValue="red">
        <Swatch value="red" color={ACCENT_COLORS.red} aria-label="Red" />
      </SwatchGroup>
      <SwatchGroup aria-label="Every accent" size="xl" defaultValue="blue">
        {Object.entries(ACCENT_COLORS).map(([accent, color]) => (
          <Swatch key={accent} value={accent} color={color} aria-label={accent} />
        ))}
      </SwatchGroup>
      <SwatchGroup aria-label="Tiles, one of them disabled" shape="square" defaultValue="green">
        <Swatch value="green" color={ACCENT_COLORS.green} aria-label="Green" />
        <Swatch value="amber" color={ACCENT_COLORS.amber} aria-label="Amber" disabled />
        <Swatch value="white" color="white" aria-label="White" />
      </SwatchGroup>
    </Edge>
  )
}
