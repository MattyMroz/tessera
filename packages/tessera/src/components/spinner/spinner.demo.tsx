import { Group } from '@mattymroz/tessera/group'
import { Spinner } from '@mattymroz/tessera/spinner'
import { Text } from '@mattymroz/tessera/text'

export function Preview() {
  return (
    <Group gap="gap">
      <Spinner label="Loading" quiet />
      <Text quiet>Looking for bubbles</Text>
    </Group>
  )
}

export function Sizes() {
  return (
    <Group>
      <Spinner label="Loading, small" size="sm" />
      <Spinner label="Loading, medium" size="md" />
      <Spinner label="Loading, large" size="lg" />
      <Spinner label="Loading, extra large" size="xl" />
    </Group>
  )
}
