'use client'

import { Button } from '@mattymroz/tessera/button'
import { Code } from '@mattymroz/tessera/code'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'
import { Bench } from './bench'
import { ROLE_GROUPS } from './color-facts'
import { ReaderScene } from './color-scenes'
import { ColorScope, usePageMode } from './color-scope'
import { Scope } from './paint'

// ── Constants ─────────────────────────────────────────────────────────────────

const LOUD = 'oklch(64% 0.26 340)'
const INSIDE_THE_SCENE = ['Text', 'Lines']
const IN_THE_SCENE = [
  'label', 'secondary-label', 'tertiary-label', 'raised-background', 'background', 'control-border', 'tint', 'on-tint', 'thumb-on',
  'success', 'warning', 'danger', 'info',
]

const NAMES = ROLE_GROUPS.flatMap(({ title, roles }) => roles.map((role) => ({ ...role, group: title })))
const SHOWN = IN_THE_SCENE.flatMap((name) => NAMES.filter((role) => role.name === name))

function titleOf(name: string): string {
  const words = name.replaceAll('-', ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function ColorNames() {
  const mode = usePageMode()
  const [chosen, setChosen] = useState('secondary-label')
  const role = SHOWN.find(({ name }) => name === chosen)
  const variable = `--ts-color-${chosen}` as const
  const loud = { [variable]: LOUD }
  const inside = role !== undefined && INSIDE_THE_SCENE.includes(role.group)

  return (
    <Bench
      drawing={
        <Scope className="overflow-clip" paint={{ borderRadius: '--ts-space-card', boxShadow: '--ts-depth-base-shadow' }}>
          <ColorScope mode={mode} values={inside ? undefined : loud} data-recipe="surface" data-variant="page" className="@container">
            <Scope values={inside ? loud : undefined} className="p-card">
              <ReaderScene name="names" />
            </Scope>
          </ColorScope>
        </Scope>
      }
    >
      <div role="group" aria-label="Color to light up" className="flex flex-wrap gap-inset">
        {SHOWN.map(({ name }) => (
          <Button key={name} size="md" hug variant="soft" aria-pressed={name === chosen} onClick={() => setChosen(name)}>
            {titleOf(name)}
          </Button>
        ))}
      </div>
      {role && (
        <div className="flex flex-col gap-group">
          <div>
            <Code>{variable}</Code>
          </div>
          <Text as="p">{role.job}</Text>
          <Text as="p" variant="description">
            {role.why}
          </Text>
        </div>
      )}
    </Bench>
  )
}
