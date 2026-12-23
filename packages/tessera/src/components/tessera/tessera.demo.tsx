'use client'

import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'

export function Extremes() {
  const [choices] = useTheme()
  return <Text>{choices.mode ?? 'The mode of the system'}</Text>
}

export function Preview() {
  const [choices, choose] = useTheme()
  return (
    <Group>
      <ToggleGroup label="Mode" value={choices.mode ?? 'system'} onValueChange={(mode) => choose({ mode: mode === 'system' ? undefined : mode })}>
        <ToggleGroupItem value="system">System</ToggleGroupItem>
        <ToggleGroupItem value="light">Light</ToggleGroupItem>
        <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
      </ToggleGroup>
      <Text quiet>The whole page follows and remembers it.</Text>
    </Group>
  )
}
