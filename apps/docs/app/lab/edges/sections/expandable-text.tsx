import { ExpandableText } from '@mattymroz/tessera/expandable-text'
import { Edge, LONG } from '../edge'

export function ExpandableTextEdge() {
  return (
    <Edge data-edge-component="expandable-text" title="Expandable text">
      <ExpandableText lines={2} moreLabel="Show more" lessLabel="Show less">
        A
      </ExpandableText>
      <ExpandableText lines={1} moreLabel={LONG} lessLabel="Show less">
        {`${LONG}. ${LONG}. ${LONG}.`}
      </ExpandableText>
    </Edge>
  )
}
