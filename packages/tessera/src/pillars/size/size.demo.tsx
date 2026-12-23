'use client'

import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { SIZES } from '@mattymroz/tessera/theme/choices'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useState } from 'react'

function Range() {
  return (
    <ToggleGroup label="Range" defaultValue="week">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
    </ToggleGroup>
  )
}

export function Preview() {
  const [step, setStep] = useState(SIZES.indexOf('md'))
  return (
    <Group axis="column" gap="section">
      <Slider label="Height" min={0} max={SIZES.length - 1} dots value={step} onValueChange={setStep} format={(value) => SIZES[value] ?? ''} />
      <Group size={SIZES[step]}>
        <Button>Save</Button>
        <Input label="Title" defaultValue="Night train" />
        <Range />
        <Switch defaultChecked>Colored</Switch>
      </Group>
    </Group>
  )
}

export function Right() {
  return (
    <Group>
      <Input label="Title" defaultValue="Night train" />
      <Range />
      <Button>Save</Button>
    </Group>
  )
}

export function Wrong() {
  return (
    <Group>
      <Group size="sm">
        <Input label="Title" defaultValue="Night train" />
      </Group>
      <Group size="lg">
        <Range />
      </Group>
      <Group size="md">
        <Button>Save</Button>
      </Group>
    </Group>
  )
}
