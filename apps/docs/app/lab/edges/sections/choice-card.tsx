import { ChoiceCard, ChoiceCardGroup } from '@mattymroz/tessera/choice-card'
import { Edge, LONG } from '../edge'

export function ChoiceCardEdge() {
  return (
    <Edge data-edge-component="choice-card" title="Choice card">
      <ChoiceCardGroup aria-label="Cut cards" defaultValue="long">
        <ChoiceCard value="long" title={LONG} description={LONG} trail={LONG} />
        <ChoiceCard value="one" title="A" />
        <ChoiceCard value="off" title="Disabled" description={LONG} trail="$9" disabled />
      </ChoiceCardGroup>
      <ChoiceCardGroup multiple aria-label="Row cards" variant="row" defaultValue={['long', 'off']}>
        <ChoiceCard value="long" title={LONG} description={LONG} trail="$1,200 a year" />
        <ChoiceCard value="one" title="A" />
        <ChoiceCard value="off" title="Disabled" description={LONG} disabled />
      </ChoiceCardGroup>
      <ChoiceCardGroup aria-label="Sliding cards" variant="slide" defaultValue="long">
        <ChoiceCard value="long" title={LONG} description={LONG} trail="$1,200 a year" />
        <ChoiceCard value="one" title="A" />
        <ChoiceCard value="off" title="Disabled" trail="$9" disabled />
      </ChoiceCardGroup>
      <ChoiceCardGroup aria-label="Four columns" columns={4} size="xs">
        <ChoiceCard value="1" title="A" trail="$1" />
        <ChoiceCard value="2" title={LONG} />
        <ChoiceCard value="3" title="A" description={LONG} />
        <ChoiceCard value="4" title="A" />
      </ChoiceCardGroup>
      <ChoiceCardGroup aria-label="Largest cards" columns={2} size="xl" defaultValue="1">
        <ChoiceCard value="1" title="A" trail="$1" />
        <ChoiceCard value="2" title={LONG} trail="$1,200 a year" />
      </ChoiceCardGroup>
    </Edge>
  )
}
