'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Progress } from '@mattymroz/tessera/progress'
import { useState } from 'react'

const STEP = 15
const ALL = 100

export function Preview() {
  const [done, setDone] = useState(46)
  return (
    <Card title="Export" actions={<Button onClick={() => setDone(done >= ALL ? 0 : Math.min(ALL, done + STEP))}>Next pages</Button>}>
      <Progress label="Pages" value={done} />
      <Progress label="Pictures" value={done} variant="line" format={(value) => `${value} of ${ALL}`} />
      <Progress label="Waiting for the server" value={null} />
    </Card>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Progress label="Nothing yet" value={0} />
      <Progress label="A crumb" value={1} variant="line" />
      <Progress label="Everything" value={ALL} />
      <Progress label="More than everything" value={ALL + STEP} variant="line" />
      <Progress label="A name that is far too long for the place that it has above the rail" value={33} />
      <Progress label="Without words" value={70} bare />
    </Group>
  )
}
