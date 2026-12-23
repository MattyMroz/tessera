import { Group } from '@mattymroz/tessera/blocks/group'
import { ring, RING_PLACES } from '@mattymroz/tessera/blocks/ring'

export function Preview() {
  return (
    <Group>
      {RING_PLACES.map((place) => (
        <span key={place} tabIndex={0} {...ring(place)}>
          {place}
        </span>
      ))}
    </Group>
  )
}
