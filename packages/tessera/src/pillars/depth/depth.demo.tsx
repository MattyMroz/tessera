'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Text } from '@mattymroz/tessera/blocks/text'
import { Badge } from '@mattymroz/tessera/badge'
import { Card } from '@mattymroz/tessera/card'
import { CHOICES } from '@mattymroz/tessera/theme/choices'
import type { CSSProperties, ReactNode } from 'react'

type PageProps = { readonly mode: (typeof CHOICES.mode)[number]; readonly children: ReactNode }

const FRAME: CSSProperties = {
  padding: 'var(--ts-fit-pad)',
  border: 'var(--ts-size-pixel) solid var(--ts-color-quiet)',
  borderRadius: 'var(--ts-shape-surface)',
}

function Page({ mode, children }: PageProps) {
  return (
    <div data-block="" data-mode={mode} style={{ background: 'var(--ts-depth-page)', borderRadius: 'var(--ts-shape-surface)' }}>
      <div data-place="free" data-ground="page" style={{ padding: 'var(--ts-fit-pad)' }}>
        {children}
      </div>
    </div>
  )
}

export function Preview() {
  return (
    <Group columns="fit" gap="pad">
      {CHOICES.mode.map((mode) => (
        <Page key={mode} mode={mode}>
          <Group axis="column" gap="pad">
            <Text kind="label">page</Text>
            <Surface level="canvas">
              <Text kind="label">canvas</Text>
              <Surface level="card">
                <Text kind="label">card</Text>
                <Surface level="popup">
                  <Text kind="label">popup</Text>
                  <Surface level="window">
                    <Text kind="label">window</Text>
                  </Surface>
                </Surface>
              </Surface>
            </Surface>
          </Group>
        </Page>
      ))}
    </Group>
  )
}

export function Right() {
  return (
    <Card title="Night train" action={<Badge tone="info">New</Badge>}>
      <Text>Chapter 12</Text>
    </Card>
  )
}

export function Wrong() {
  return (
    <div style={FRAME}>
      <Group axis="column">
        <Group spread>
          <Text kind="title">Night train</Text>
          <span style={{ ...FRAME, paddingBlock: 0, paddingInline: 'var(--ts-fit-near)' }}>
            <Text kind="caption">New</Text>
          </span>
        </Group>
        <div style={FRAME}>
          <Text>Chapter 12</Text>
        </div>
      </Group>
    </div>
  )
}
