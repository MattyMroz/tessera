'use client'

import { Text } from '@mattymroz/tessera/blocks/text'
import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Switch } from '@mattymroz/tessera/switch'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import type { CSSProperties } from 'react'

const RING: CSSProperties = {
  display: 'inline-grid',
  borderRadius: 'var(--ts-shape-cell)',
  outline: 'var(--ts-focus-ring) solid var(--ts-focus-ring-color)',
  outlineOffset: 'var(--ts-focus-away)',
}

const FRAME: CSSProperties = { display: 'inline-grid', borderRadius: 'var(--ts-shape-cell)', outline: 'var(--ts-focus-ring) solid var(--ts-color-ink)' }

export function Preview() {
  return (
    <Group axis="column">
      <Text>
        Click the first button and press <Kbd keys={['Tab']} /> to walk on.
      </Text>
      <Group>
        <Button>Save</Button>
        <Button variant="soft">Cancel</Button>
        <Input label="Title" defaultValue="Night train" />
        <ToggleGroup label="Range" defaultValue="week">
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
        </ToggleGroup>
        <Checkbox defaultChecked>Colored</Checkbox>
        <Switch defaultChecked>Sound</Switch>
      </Group>
    </Group>
  )
}

export function Right() {
  return (
    <span style={RING}>
      <Button>Save</Button>
    </span>
  )
}

export function Wrong() {
  return (
    <span style={FRAME}>
      <Input label="Title" defaultValue="Night train" />
    </span>
  )
}
