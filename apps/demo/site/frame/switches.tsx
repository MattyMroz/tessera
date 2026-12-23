'use client'

import { Group } from '@mattymroz/tessera/group'
import { Select } from '@mattymroz/tessera/select'
import { CHOICES } from '@mattymroz/tessera/theme/choices'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'

const CORNERS = { full: 'Capsules', lg: 'Large corners', md: 'Medium corners', sm: 'Small corners', none: 'No corners' } as const
const SIZES = { sm: 'Small', md: 'Medium', lg: 'Large', xl: 'Extra large' } as const

export function Switches() {
  const [{ mode, corners, size, accent }, choose] = useTheme()
  return (
    <Group>
      <Select label="Accent" placeholder="Accent" value={typeof accent === 'string' ? accent : 'ink'} items={CHOICES.accent.map((id) => ({ id, title: write(id) }))} onValueChange={(next) => choose({ accent: CHOICES.accent.find((id) => id === next) })} />
      <Select label="Corners" placeholder="Corners" value={corners ?? 'full'} items={CHOICES.corners.map((id) => ({ id, title: CORNERS[id] }))} onValueChange={(next) => choose({ corners: CHOICES.corners.find((id) => id === next) })} />
      <Select label="Size" placeholder="Size" value={size ?? 'md'} items={CHOICES.size.map((id) => ({ id, title: SIZES[id] }))} onValueChange={(next) => choose({ size: CHOICES.size.find((id) => id === next) })} />
      <ToggleGroup label="Mode" value={mode ?? 'system'} onValueChange={(next) => choose({ mode: next === 'system' ? undefined : next })}>
        <ToggleGroupItem value="system">System</ToggleGroupItem>
        <ToggleGroupItem value="light">Light</ToggleGroupItem>
        <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
      </ToggleGroup>
    </Group>
  )
}

function write(name: string): string {
  return `${name.slice(0, 1).toUpperCase()}${name.slice(1)}`
}
