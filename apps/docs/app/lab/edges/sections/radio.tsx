import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { Edge, LONG } from '../edge'

const PAGES = Array.from({ length: 12 }, (_, index) => String(index + 1))

export function RadioEdge() {
  return (
    <Edge data-edge-component="radio" title="Radio">
      <RadioGroup size="xs" aria-label="Extra small" defaultValue="a">
        <Radio value="a">First</Radio>
        <Radio value="b">Second</Radio>
      </RadioGroup>
      <RadioGroup size="xl" aria-label="Long labels" defaultValue="a">
        <Radio value="a">Translate every bubble of the chapter and keep the original lettering</Radio>
        <Radio value="b">Only the selected pages</Radio>
      </RadioGroup>
      <RadioGroup aria-label="Nothing chosen">
        <Radio value="a">A</Radio>
        <Radio value="b" disabled>
          {LONG}
        </Radio>
      </RadioGroup>
      <RadioGroup aria-label="Disabled" defaultValue="a" disabled>
        <Radio value="a">{LONG}</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>
      <RadioGroup aria-label="Many options" defaultValue="1">
        {PAGES.map((page) => (
          <Radio key={page} value={page}>
            {page}
          </Radio>
        ))}
      </RadioGroup>
    </Edge>
  )
}
