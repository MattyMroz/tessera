'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { Input } from '@mattymroz/tessera/input'
import { Menu, MenuItem } from '@mattymroz/tessera/menu'
import { Progress } from '@mattymroz/tessera/progress'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { Select } from '@mattymroz/tessera/select'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useState, type ReactNode } from 'react'

const LANGUAGES = [{ id: 'en', title: 'English' }]

const CONTROLS: Readonly<Record<string, ReactNode>> = {
  Input: <Input defaultValue="Ada" />,
  Select: <Select items={LANGUAGES} placeholder="Choose" />,
  Tiles: (
    <ToggleGroup defaultValue="day">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
    </ToggleGroup>
  ),
  Radios: (
    <RadioGroup defaultValue="solo">
      <Radio value="solo">Solo</Radio>
    </RadioGroup>
  ),
  Boxes: (
    <CheckboxGroup>
      <Checkbox value="art">Art</Checkbox>
    </CheckboxGroup>
  ),
  Box: <Checkbox>News</Checkbox>,
  Switch: <Switch>Quiet</Switch>,
  Slider: <Slider label="Volume" defaultValue={40} />,
  'Bare slider': <Slider bare label="Bare slider" defaultValue={40} />,
  'Inline edit': <InlineEdit label="Name" defaultValue="Ada" />,
}

const SHOWN: Readonly<Record<string, ReactNode>> = { Progress: <Progress bare label="Progress" value={40} />, Button: <Button>Pick</Button> }

export function Widths() {
  return (
    <Card title="Widths">
      {Object.entries({ ...CONTROLS, ...SHOWN }).map(([name, control]) => (
        <Field key={name} label={name}>
          {control}
        </Field>
      ))}
    </Card>
  )
}

export function Wrong() {
  return (
    <Card title="Wrong">
      {Object.entries(CONTROLS).map(([name, control]) => (
        <Field key={name} label={name} hint="A hint" error="It is wrong">
          {control}
        </Field>
      ))}
    </Card>
  )
}

export function Written() {
  return (
    <Card title="Written">
      <Field label="Name" validate={(name) => (String(name).length > 3 ? null : 'It is too short.')}>
        <InlineEdit label="Name" defaultValue="Adam" required />
      </Field>
    </Card>
  )
}

export function Off() {
  const [used, setUsed] = useState(0)
  const use = (): void => setUsed((times) => times + 1)
  return (
    <Card title="Off">
      <Field label="Everything" disabled>
        <Group>
          {Object.entries(CONTROLS).map(([name, control]) => (
            <Group key={name}>{control}</Group>
          ))}
          <Button onClick={use}>In the row</Button>
          <Input label="Code" end={<Button onClick={use}>At the end</Button>} />
          <Menu trigger={<Button>More</Button>}>
            <MenuItem onSelect={use}>Copy</MenuItem>
          </Menu>
        </Group>
      </Field>
      <Text>{`Used ${used} times`}</Text>
    </Card>
  )
}
