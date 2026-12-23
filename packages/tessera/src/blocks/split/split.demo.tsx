'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { ring } from '@mattymroz/tessera/blocks/ring'
import { Pane, Panes, Split } from '@mattymroz/tessera/blocks/split'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Text } from '@mattymroz/tessera/text'
import type { CSSProperties } from 'react'

type SidesProps = { readonly axis: 'row' | 'column'; readonly look: 'line' | 'none'; readonly share: number; readonly closed?: 'start' | 'end' }

const ROOM: CSSProperties = { inlineSize: 'var(--ts-layout-medium)', blockSize: 'var(--ts-layout-side)' }
const TALL: CSSProperties = { blockSize: 'var(--ts-layout-tile)' }
const HELD = { 'data-held': '' } as const

export function Preview() {
  return (
    <Group axis="column">
      <Text>Before</Text>
      <Split />
      <Text>Between</Text>
      <Split label="or" />
      <Group>
        <Text>Left</Text>
        <Split axis="column" />
        <Text>Right</Text>
      </Group>
    </Group>
  )
}

function Sides({ axis, look, share, closed }: SidesProps) {
  const [start, end] = look === 'line' ? ['Before the line', 'After the line'] : [<Surface level="card">One</Surface>, <Surface level="card">Two</Surface>]
  return (
    <Panes axis={axis} look={look} share={share} closed={closed}>
      <Pane>{start}</Pane>
      <Split axis={axis === 'row' ? 'column' : 'row'} look={look} drag grip={<span {...ring('around')} tabIndex={0} />} {...HELD} />
      <Pane>{end}</Pane>
    </Panes>
  )
}

export function Dragged() {
  return (
    <>
      <div style={ROOM}>
        <Sides axis="row" look="none" share={0.4} />
      </div>
      <div style={ROOM}>
        <Sides axis="column" look="none" share={0.5} />
      </div>
      <div style={ROOM}>
        <Sides axis="row" look="none" share={0} closed="start" />
      </div>
    </>
  )
}

export function InOneSurface() {
  return (
    <>
      <Surface level="card" width="medium">
        <div style={TALL}>
          <Sides axis="row" look="line" share={0.4} />
        </div>
      </Surface>
      <Surface level="card" width="medium">
        <div style={TALL}>
          <Sides axis="column" look="line" share={0.5} />
        </div>
      </Surface>
    </>
  )
}
