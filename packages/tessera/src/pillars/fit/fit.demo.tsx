'use client'

import { Text } from '@mattymroz/tessera/blocks/text'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Slider } from '@mattymroz/tessera/slider'
import { SIZES } from '@mattymroz/tessera/theme/choices'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Plus from 'lucide-react/icons/plus'
import { useState, type ReactNode } from 'react'

const DISTANCES: readonly (readonly [name: string, meaning: string, sample: ReactNode])[] = [
  [
    'seam',
    'Tiles of one track',
    <ToggleGroup key="seam" label="Range" defaultValue="week">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
    </ToggleGroup>,
  ],
  ['inset', 'The edge of a field and the button in it', <Input key="inset" label="Coupon" placeholder="Coupon" end={<Button variant="raised">Apply</Button>} />],
  [
    'gap',
    'An icon and its words',
    <Button key="gap" variant="soft" icon={<Plus />}>
      New page
    </Button>,
  ],
  [
    'near',
    'Two controls in a row',
    <Group key="near">
      <Button>Save</Button>
      <Button variant="soft">Cancel</Button>
    </Group>,
  ],
  [
    'stack',
    'Two rows of settings',
    <Group key="stack" axis="column">
      <Checkbox defaultChecked>Colored</Checkbox>
      <Checkbox>Sharp</Checkbox>
    </Group>,
  ],
]

export function Preview() {
  const [step, setStep] = useState(SIZES.indexOf('md'))
  return (
    <Group axis="column" gap="section">
      <Slider label="Height" min={0} max={SIZES.length - 1} dots value={step} onValueChange={setStep} format={(value) => SIZES[value] ?? ''} />
      <Group axis="column" gap="section" size={SIZES[step]}>
        {DISTANCES.map(([name, meaning, sample]) => (
          <Group key={name} columns={['fill', 'fill']}>
            <Group axis="column" gap="inset">
              <Text kind="label">{name}</Text>
              <Text kind="caption" quiet>
                {meaning}
              </Text>
            </Group>
            {sample}
          </Group>
        ))}
      </Group>
    </Group>
  )
}

export function Right() {
  return (
    <Card title="Account">
      <Field label="Name">
        <Input defaultValue="Ada Lovelace" />
      </Field>
      <Field label="Email" hint="Only you see it">
        <Input defaultValue="ada@example.com" />
      </Field>
      <Field label="Letters">
        <CheckboxGroup defaultChosenItems={['new']}>
          <Checkbox value="new">New chapters</Checkbox>
          <Checkbox value="replies">Replies</Checkbox>
        </CheckboxGroup>
      </Field>
    </Card>
  )
}

export function Wrong() {
  return (
    <Card>
      <Group axis="column" gap="stack">
        <Text kind="title">Account</Text>
        <Text kind="label">Name</Text>
        <Input label="Name" defaultValue="Ada Lovelace" />
        <Text kind="label">Email</Text>
        <Input label="Email" defaultValue="ada@example.com" />
        <Text kind="caption" quiet>
          Only you see it
        </Text>
        <Text kind="label">Letters</Text>
        <Checkbox defaultChecked>New chapters</Checkbox>
        <Checkbox>Replies</Checkbox>
      </Group>
    </Card>
  )
}
