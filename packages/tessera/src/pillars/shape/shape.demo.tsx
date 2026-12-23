'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { CHOICES } from '@mattymroz/tessera/theme/choices'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useState, type CSSProperties } from 'react'

type Corners = (typeof CHOICES.corners)[number]

type NestProps = { readonly inner: CSSProperties['borderRadius'] }

const GAP = 'var(--ts-fit-pad)'
const OUTER: CSSProperties = {
  inlineSize: 'var(--ts-layout-side)',
  blockSize: 'var(--ts-layout-tile)',
  padding: GAP,
  boxSizing: 'border-box',
  borderRadius: 'var(--ts-size-tall)',
  background: 'var(--ts-state-2)',
}

const INNER: CSSProperties = { blockSize: '100%', background: 'var(--ts-depth-tile)', boxShadow: 'var(--ts-depth-tile-shadow)' }

function Nest({ inner }: NestProps) {
  return (
    <div data-block="" style={OUTER}>
      <div style={{ ...INNER, borderRadius: inner }} />
    </div>
  )
}

export function Preview() {
  const [corners, setCorners] = useState<Corners>('full')
  return (
    <Group axis="column" gap="section">
      <ToggleGroup label="Corners" value={corners} onValueChange={setCorners}>
        {CHOICES.corners.map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div data-corners={corners}>
        <Card title="Night train" action={<Badge tone="success">Published</Badge>} actions={<Button>Save</Button>}>
          <Group>
            <Avatar label="Ada Lovelace" />
            <Input label="Title" defaultValue="Night train" />
            <ToggleGroup label="Range" defaultValue="week">
              <ToggleGroupItem value="day">Day</ToggleGroupItem>
              <ToggleGroupItem value="week">Week</ToggleGroupItem>
            </ToggleGroup>
          </Group>
          <Checkbox defaultChecked>Colored</Checkbox>
        </Card>
      </div>
    </Group>
  )
}

export function Right() {
  return <Nest inner={`calc(var(--ts-size-tall) - ${GAP})`} />
}

export function Wrong() {
  return <Nest inner="var(--ts-size-tall)" />
}
