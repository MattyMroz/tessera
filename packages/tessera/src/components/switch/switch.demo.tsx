'use client'

import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

export function Preview() {
  const [isQuiet, setQuiet] = useState(true)
  return (
    <Card title="Night">
      <Switch checked={isQuiet} onCheckedChange={setQuiet}>
        Quiet hours
      </Switch>
      <Text quiet>{isQuiet ? 'Nothing rings from 22:00 to 7:00.' : 'Everything rings.'}</Text>
    </Card>
  )
}

export function InRow() {
  return <Switch defaultChecked>Sound</Switch>
}

export function Described() {
  return (
    <Group axis="column">
      <Switch defaultChecked description="Every page waits on this computer.">
        Read offline
      </Switch>
      <Switch description="Only on a fast network.">Large pictures</Switch>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Group>
        <Switch label="Without words" />
        <Switch label="On without words" defaultChecked />
        <Switch label="Off for good" disabled />
        <Switch label="On for good" defaultChecked disabled />
      </Group>
      <Switch>Words that are long enough to take two lines beside a switch when the place they stand in gets narrow enough for it</Switch>
    </Group>
  )
}
