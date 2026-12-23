'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Meter } from '@mattymroz/tessera/meter'
import { useState } from 'react'

const DISK = 15
const PEOPLE = 8

const gigabytes = (value: number) => `${value.toFixed(1)} GB`

export function Preview() {
  const [exports, setExports] = useState(1.9)
  const used = 6.2 + 3.4 + exports
  return (
    <Card title="Space" actions={<Button onClick={() => setExports(exports > 0 ? 0 : 1.9)}>{exports > 0 ? 'Delete the exports' : 'Export again'}</Button>}>
      <Meter
        label="Storage"
        max={DISK}
        items={[
          { title: 'Pages', value: 6.2 },
          { title: 'Fonts', value: 3.4 },
          { title: 'Exports', value: exports },
        ]}
        usedLabel={`${used.toFixed(1)} of ${DISK} GB`}
        restLabel="Free"
        format={gigabytes}
      />
      <Meter label="People" max={PEOPLE} items={[{ title: 'Working', value: 3 }]} usedLabel={`3 of ${PEOPLE}`} restLabel="Free places" />
    </Card>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Meter label="Nothing yet" max={DISK} items={[{ title: 'Pages', value: 0 }]} restLabel="Free" format={gigabytes} />
      <Meter
        label="Crumbs"
        max={DISK}
        items={[
          { title: 'Pages', value: 0.01 },
          { title: 'Fonts', value: 0.02 },
        ]}
        restLabel="Free"
        format={(value) => `${value.toFixed(2)} GB`}
      />
      <Meter
        label="More than there is"
        max={DISK}
        items={[
          { title: 'Pages', value: 12 },
          { title: 'A kind of files with a very long name', value: 6 },
        ]}
        restLabel="Free"
        format={gigabytes}
      />
    </Group>
  )
}
