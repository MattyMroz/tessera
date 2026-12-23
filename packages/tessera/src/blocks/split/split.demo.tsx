import { Group } from '@mattymroz/tessera/blocks/group'
import { Split } from '@mattymroz/tessera/blocks/split'
import { Text } from '@mattymroz/tessera/text'

export function Preview() {
  return (
    <Group axis="column">
      <Text>Before</Text>
      <Split />
      <Text>Between</Text>
      <Split label="or" />
      <Group>
        <Text>Left</Text>
        <Split axis="column" />
        <Text>Right</Text>
      </Group>
    </Group>
  )
}
