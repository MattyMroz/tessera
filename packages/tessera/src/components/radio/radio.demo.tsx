import { Card } from '@mattymroz/tessera/card'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'

export function Preview() {
  return (
    <Card title="Reading">
      <Field label="Direction">
        <RadioGroup defaultValue="right">
          <Radio value="right">From the right</Radio>
          <Radio value="left">From the left</Radio>
          <Radio value="down">Down one long strip</Radio>
        </RadioGroup>
      </Field>
    </Card>
  )
}

export function InRow() {
  return (
    <RadioGroup label="Only one" defaultValue="one">
      <Radio value="one">One page</Radio>
    </RadioGroup>
  )
}

export function Described() {
  return (
    <RadioGroup label="Plan" defaultValue="team">
      <Radio value="solo" description="One person, all the tools.">
        Solo
      </Radio>
      <Radio value="team" description="Up to twelve people and one glossary.">
        Team
      </Radio>
    </RadioGroup>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <RadioGroup label="Nothing chosen">
        <Radio value="a">A choice that nobody made yet</Radio>
        <Radio value="b" disabled>
          One that is off
        </Radio>
      </RadioGroup>
      <RadioGroup label="All of it off" defaultValue="a" disabled>
        <Radio value="a">Chosen and off</Radio>
        <Radio value="b">Off</Radio>
      </RadioGroup>
    </Group>
  )
}
