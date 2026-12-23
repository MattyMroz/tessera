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

export function InText() {
  return (
    <Text>
      Press <Kbd keys={['Ctrl', 'S']} /> to save the page, or <Kbd keys={['Esc']} /> to leave it as it was.
    </Text>
  )
}

export function Extremes() {
  return (
    <Group>
      <Kbd keys={['K']} />
      <Kbd keys={['⌘', '⌥', '⇧', '↵']} />
      <Kbd keys={['Page down']} />
      <Kbd keys={['G', 'G']} />
    </Group>
  )
}
