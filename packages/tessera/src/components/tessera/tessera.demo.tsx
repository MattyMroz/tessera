'use client'

import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'

export function Extremes() {
  const { choices, mode } = useTheme()
  return <Text>{`The page is ${mode}, the choice is ${choices.mode}`}</Text>
}

export function Preview() {
  const { choices, choose } = useTheme()
  return (
    <Group>
      <ToggleGroup label="Mode" value={choices.mode} onValueChange={(mode) => choose({ mode })}>
        <ToggleGroupItem value="system">System</ToggleGroupItem>
        <ToggleGroupItem value="light">Light</ToggleGroupItem>
        <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
      </ToggleGroup>
      <Text quiet>The whole page follows and remembers it.</Text>
    </Group>
  )
}
