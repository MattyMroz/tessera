import { DescriptionItem, DescriptionList } from '@mattymroz/tessera/description-list'
import { Edge, LONG } from '../edge'

export function DescriptionListEdge() {
  return (
    <Edge data-edge-component="description-list" title="Description list">
      <DescriptionList>
        <DescriptionItem label="A">1</DescriptionItem>
        <DescriptionItem label={LONG}>{LONG}</DescriptionItem>
      </DescriptionList>
      <DescriptionList layout="ends">
        <DescriptionItem label={LONG}>{LONG}</DescriptionItem>
      </DescriptionList>
      <DescriptionList layout="stacked">
        <DescriptionItem label={LONG}>1</DescriptionItem>
        <DescriptionItem label="B">{LONG}</DescriptionItem>
      </DescriptionList>
    </Edge>
  )
}
