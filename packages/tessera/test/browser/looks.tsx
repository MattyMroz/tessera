import { Avatar, AvatarGroup } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Bell from 'lucide-react/icons/bell'
import type { ReactNode } from 'react'

const MISTAKE = 'It has to be a city by the sea.'
const LONG = 'Chapter 12 opens on a quiet street. The letters on the shop sign are drawn by hand, so they are translated last, after every bubble of the page has its place and its size.'

export function Cards() {
  const quiet = <Switch description="Nothing rings at night.">Quiet hours</Switch>
  return (
    <>
      <Card>
        <Field label="Name">
          <Input defaultValue="Hamburg" />
        </Field>
      </Card>
      <Card>
        <Slider label="Volume" defaultValue={40} />
      </Card>
      <Card>
        <Checkbox>Keep me signed in</Checkbox>
      </Card>
      <Card>{quiet}</Card>
      <Card title="Night">{quiet}</Card>
      <Card title="Night" description="When nothing rings" />
      <Card title="Night" description="When nothing rings" action={<Button variant="ghost">Change</Button>} />
      <Card>
        <Text>Plain words</Text>
        <Avatar label="Ada Lovelace" />
      </Card>
    </>
  )
}

export function Mistakes() {
  const controls: readonly ReactNode[] = [
    <Input key="input" defaultValue="Hamburg" />,
    <ToggleGroup key="track" defaultValue="one">
      <ToggleGroupItem value="one">One</ToggleGroupItem>
      <ToggleGroupItem value="two">Two</ToggleGroupItem>
    </ToggleGroup>,
    <Checkbox key="checkbox">Hamburg</Checkbox>,
    <Switch key="switch" defaultChecked>
      Hamburg
    </Switch>,
    <RadioGroup key="radio">
      <Radio value="one">Hamburg</Radio>
    </RadioGroup>,
  ]
  return controls.map((control, index) => (
    <Field key={index} label="City" error={MISTAKE}>
      {control}
    </Field>
  ))
}

export function Ends() {
  return (
    <Card title="Members">
      <Group spread>
        <Text>Ada Lovelace</Text>
        <Group>
          <Badge>Owner</Badge>
          <Button variant="ghost" icon={<Bell />} label="Ring" />
        </Group>
      </Group>
      <Group spread>
        <Badge>Sound</Badge>
        <Switch label="Sound" />
      </Group>
      <AvatarGroup label="Readers">
        <Avatar label="Ada Lovelace" />
        <Avatar label="Grace Hopper" />
      </AvatarGroup>
    </Card>
  )
}

export function Words() {
  return (
    <>
      <Text>{LONG}</Text>
      <Text kind="code">{LONG}</Text>
      <Input label="Find a page" icon={<Bell />} placeholder="Find a page" />
      <Input label="Coupon" defaultValue="NIGHT" end={<Button variant="soft">Apply</Button>} />
      <Button variant="soft">Apply</Button>
    </>
  )
}
