'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Group } from '@mattymroz/tessera/group'
import { Progress } from '@mattymroz/tessera/progress'
import { Select } from '@mattymroz/tessera/select'
import { Switch } from '@mattymroz/tessera/switch'
import { CHOICES, type AccentName } from '@mattymroz/tessera/theme/choices'
import { useState, type CSSProperties } from 'react'

const ACCENTS = CHOICES.accent.map((name) => ({ id: name, title: name }))

const STATES = [
  ['success', 'Published'],
  ['warning', 'On hold'],
  ['info', 'In review'],
] as const

const LOUD: CSSProperties = {
  paddingInline: 'var(--ts-fit-near)',
  borderRadius: 'var(--ts-shape-label)',
  color: 'var(--ts-color-on-ink)',
  font: '600 var(--ts-type-caption-size) / var(--ts-type-body-line) var(--ts-type-family)',
}

export function Preview() {
  const [accent, setAccent] = useState<AccentName>('ink')
  const pick = (id: string): void => setAccent(CHOICES.accent.find((name) => name === id) ?? 'ink')
  return (
    <Group axis="column" gap="section">
      <Select label="Accent" items={ACCENTS} placeholder="Choose an accent" value={accent} onValueChange={pick} />
      <Group columns="fit">
        {CHOICES.mode.map((mode) => (
          <Card key={mode} mode={mode} accent={accent} title={mode === 'light' ? 'Light' : 'Dark'} actions={<Button>Save</Button>}>
            <Checkbox defaultChecked>Colored</Checkbox>
            <Switch defaultChecked>Sound</Switch>
            <Progress label="Pages" value={60} />
          </Card>
        ))}
      </Group>
    </Group>
  )
}

export function Right() {
  return (
    <Group>
      {STATES.map(([tone, words]) => (
        <Badge key={tone} tone={tone}>
          {words}
        </Badge>
      ))}
    </Group>
  )
}

export function Wrong() {
  return (
    <Group>
      {STATES.map(([tone, words]) => (
        <span key={tone} style={{ ...LOUD, background: `var(--ts-color-${tone})` }}>
          {words}
        </span>
      ))}
    </Group>
  )
}
