'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Splitter } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const LAYERS = ['Letters', 'Bubbles', 'Sound effects', 'Notes', 'Drawing', 'Tones', 'Grid', 'Paper']
const LONG = 'Averyveryverylongwordwithoutasinglespaceinsideit'
const OPEN = 0.375

export function Preview() {
  return (
    <Splitter
      label="Layers"
      defaultValue={0.375}
      collapse="end"
      start={
        <Card title="Layers">
          <Group axis="column">
            {LAYERS.map((layer) => (
              <Checkbox key={layer} defaultChecked={layer !== 'Grid'}>
                {layer}
              </Checkbox>
            ))}
          </Group>
        </Card>
      }
      end={
        <Splitter
          axis="column"
          label="Page 3"
          start={
            <Card title="Page 3">
              <Input label="Name of the page" defaultValue="The last train" />
            </Card>
          }
          end={<Card title="Notes">The bubble in the corner is a thought, not a shout.</Card>}
        />
      }
    />
  )
}

export function OneSurface() {
  return (
    <Card title="Bubble 14">
      <Splitter
        line
        label="Japanese"
        start={
          <Group axis="column" gap="inset">
            <Text quiet>Japanese</Text>
            <Text>もう遅い。明日の朝、駅で待っている。来なかったら、一人で行く。</Text>
          </Group>
        }
        end={
          <Group axis="column" gap="inset">
            <Text quiet>English</Text>
            <Text>It is too late. I will wait at the station tomorrow morning. If you do not come, I will go alone.</Text>
          </Group>
        }
      />
    </Card>
  )
}

export function Closing() {
  const [share, setShare] = useState(OPEN)
  const isOpen = share > 0
  return (
    <Group axis="column">
      <Button variant="soft" onClick={() => setShare(isOpen ? 0 : OPEN)}>
        {isOpen ? 'Hide the details' : 'Show the details'}
      </Button>
      <Splitter
        label="Details"
        collapse="start"
        value={share}
        onValueCommit={setShare}
        start={<Card title="Details">24 pages, 118 bubbles, read by 4 people.</Card>}
        end={<Card title="Chapter 12">Everybody waits for the last train, and nobody knows that it left an hour ago. The clock over the door has stopped.</Card>}
      />
    </Group>
  )
}

export function Saved() {
  const [saved, setSaved] = useState(0.5)
  return (
    <Group axis="column">
      <Splitter
        label="Before"
        leastStart="rail"
        leastEnd="input"
        onValueCommit={setSaved}
        start={<Card>Before</Card>}
        end={<Card>After</Card>}
      />
      <Text quiet>Saved: {Math.round(saved * 100)}%</Text>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Splitter label="Long words" defaultValue={0.2} start={<Card title={LONG} />} end={<Card>{LONG}</Card>} />
      <Splitter label="Closed" defaultValue={0} collapse="start" start={<Card>Closed</Card>} end={<Card>The other one is closed</Card>} />
      <Splitter label="Past the end" defaultValue={Number.POSITIVE_INFINITY} start={<Card>As wide as it can be</Card>} end={<Card>Least</Card>} />
      <Splitter label="Empty" start={null} end={<Card>Nothing on the other side</Card>} />
    </Group>
  )
}
