'use client'

import { Bar } from '@mattymroz/tessera/blocks/bar'
import { Box } from '@mattymroz/tessera/blocks/box'
import { Group } from '@mattymroz/tessera/blocks/group'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Text } from '@mattymroz/tessera/blocks/text'
import { useState } from 'react'

const QUARTERS = [0, 0.25, 0.5, 0.75, 1]
const STORAGE = [0.45, 0.2, 0.1]
const SHARES = [0, 0.01, 0.1, 0.25, 0.5, 0.75, 0.9, 0.99, 1]

export function Preview() {
  return (
    <Surface level="card" width="narrow">
      <Bar look="rail" to={0.35} />
      <Bar look="rail" to={0.62} parts={10} />
      <Bar look="rail" parts={STORAGE} />
      <Bar look="rail" unknown />
      <Bar look="well" to={0} />
      <Bar look="well" to={0.5} dots={QUARTERS} />
      <Bar look="well" from={0.25} to={0.75} gripStart={<span />} />
      <Bar look="well" to={1} />
    </Surface>
  )
}

export function Rings() {
  const [to, setTo] = useState(0.1)
  return (
    <>
      <Group>
        {SHARES.map((share) => (
          <Bar key={share} look="rail" shape="ring" to={share} />
        ))}
        <Bar look="rail" shape="ring" unknown />
      </Group>
      <Group>
        <Bar
          look="rail"
          shape="ring"
          height="header"
          to={to}
          value={
            <Text kind="label" numeric>
              {`${to * 100}%`}
            </Text>
          }
        />
        {[0, 0.1, 0.9, 1].map((next) => (
          <Box key={next} as="button" look="soft" data-press="" onClick={() => setTo(next)}>{`${next * 100}%`}</Box>
        ))}
      </Group>
    </>
  )
}
