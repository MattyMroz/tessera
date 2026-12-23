import { Group } from '@mattymroz/tessera/group'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Text } from '@mattymroz/tessera/text'

export function Preview() {
  return (
    <Group>
      <Kbd keys={['Ctrl', 'Shift', 'P']} />
      <Text quiet>opens every command</Text>
    </Group>
  )
}

export function InRow() {
  return <Kbd keys={['Ctrl', 'K']} />
}

export function Extremes() {
  return (
    <Group>
      <Kbd keys={['K']} />
      <Kbd keys={['⌘', '⌥', '⇧', '↵']} />
      <Kbd keys={['Page down']} />
    </Group>
  )
}
