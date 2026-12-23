'use client'

import { Box } from '@mattymroz/tessera/blocks/box'
import { Pill } from '@mattymroz/tessera/blocks/pill'
import { ring } from '@mattymroz/tessera/blocks/ring'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { TILE_GROUP, Track } from '@mattymroz/tessera/blocks/track'
import { useState } from 'react'

const TILES = ['One', 'Two', 'Three'] as const
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September'] as const
const IN_A_WELL = ['hover', 'chosen', 'raised', 'full', 'knob'] as const

type FolderProps = { readonly first: string; readonly tabs: readonly string[] }

function Tiles() {
  const [chosen, choose] = useState<string>('One')
  return TILES.map((name) => (
    <Box key={name} as="button" look="ghost" aria-pressed={name === chosen} onClick={() => choose(name)}>
      {name}
    </Box>
  ))
}

function Tabs({ first, tabs }: FolderProps) {
  const [chosen, choose] = useState(first)
  return (
    <div>
      <Track look="folder" share="content" role="tablist" aria-label="Files">
        <Pill look="hover" />
        <Pill look="folder" />
        {tabs.map((name) => (
          <Box key={name} as="button" {...ring('inside')} look="ghost" role="tab" data-press="" aria-selected={name === chosen} onClick={() => choose(name)}>
            {name}
          </Box>
        ))}
      </Track>
      <Surface level="card" joined="top" width="narrow">
        {chosen}
      </Surface>
    </div>
  )
}

export function Preview() {
  return IN_A_WELL.map((look) => (
    <Track key={look} look="well">
      <Pill look={look} />
      <Tiles />
    </Track>
  ))
}

export function Folder() {
  return TILES.map((first) => <Tabs key={first} first={first} tabs={TILES} />)
}

export function FolderThatScrolls() {
  return (
    <div style={{ inlineSize: 'var(--ts-layout-narrow)' }}>
      <Tabs first="April" tabs={MONTHS} />
    </div>
  )
}

export function Range() {
  const weeks = [0, 7, 14].map((start) => Array.from({ length: 7 }, (_, index) => start + index + 1))
  return (
    <Track look="none" columns={7} role="grid" aria-label="Days">
      <Pill look="hover" />
      <Pill look="full" range />
      {weeks.map((week) => (
        <div key={week[0]} {...TILE_GROUP} role="row">
          {week.map((day) => (
            <Box key={day} as="button" look="ghost" role="gridcell" data-press="" aria-selected={day >= 5 && day <= 17} data-chosen={day === 5 || day === 17 ? '' : undefined}>
              {day}
            </Box>
          ))}
        </div>
      ))}
    </Track>
  )
}

export function Line() {
  const [chosen, choose] = useState(0)
  return (
    <Track look="none">
      <Pill look="line" />
      {[4, 8, 1, 5, 1, 6].map((digit, index) => (
        <Box key={digit + index * 10} as="button" look="field" data-chosen={index === chosen ? '' : undefined} onClick={() => choose(index)}>
          {digit}
        </Box>
      ))}
    </Track>
  )
}
