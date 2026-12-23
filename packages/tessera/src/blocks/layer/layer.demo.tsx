'use client'

import type { ReactNode } from 'react'
import { Box } from '@mattymroz/tessera/blocks/box'
import { Group } from '@mattymroz/tessera/blocks/group'
import { Layer, LAYER_ALIGNS, LAYER_CONTENT, LAYER_SIDES, standInStack } from '@mattymroz/tessera/blocks/layer'
import { Row, Rows } from '@mattymroz/tessera/blocks/row'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Track } from '@mattymroz/tessera/blocks/track'
import { View } from '@mattymroz/tessera/blocks/view'

const CHAPTERS = Array.from({ length: 12 }, (_, index) => `Chapter ${index + 1}`)
const TOASTS = ['Chapter 12 downloaded', 'Series added to the library', 'Reading list shared', 'Cover replaced'] as const
const TOAST_HEIGHT = 50

function Window({ narrow, children }: { readonly narrow?: boolean; readonly children: ReactNode }) {
  return (
    <div
      style={{
        contain: 'layout',
        overflow: 'clip',
        inlineSize: narrow ? 'var(--ts-layout-narrow)' : 'var(--ts-layout-wide)',
        blockSize: 'var(--ts-layout-side)',
        backgroundColor: 'var(--ts-depth-canvas)',
      }}
    >
      {children}
    </div>
  )
}

export function Preview() {
  return (
    <Window>
      <Layer place="center" scrim />
      <Layer place="center">
        <div {...LAYER_CONTENT}>
          <Surface level="window" width="side">
            A window in the middle
          </Surface>
        </div>
      </Layer>
    </Window>
  )
}

export function Sides() {
  return (
    <Group axis="column">
      {LAYER_SIDES.map((side) => (
        <Window key={side}>
          <Layer place="side" side={side} scrim />
          <Layer place="side" side={side}>
            <div {...LAYER_CONTENT}>
              <Surface level="window" width="side">
                A panel at the {side}
              </Surface>
            </div>
          </Layer>
        </Window>
      ))}
    </Group>
  )
}

export function SidesOnPhone() {
  return (
    <Group>
      {(['right', 'left'] as const).map((side) => (
        <Window key={side} narrow>
          <Layer place="side" side={side} scrim />
          <Layer place="side" side={side}>
            <div {...LAYER_CONTENT}>
              <Surface level="window" width="tile">
                Opened from the {side}
              </Surface>
            </div>
          </Layer>
        </Window>
      ))}
    </Group>
  )
}

export function Corners() {
  return (
    <Window>
      {LAYER_SIDES.flatMap((side) =>
        LAYER_ALIGNS.map((align) => (
          <Layer key={`${side} ${align}`} place="corner" side={side} align={align}>
            <div {...LAYER_CONTENT}>
              <Box look="raised" hug>
                {side} {align}
              </Box>
            </div>
          </Layer>
        )),
      )}
    </Window>
  )
}

export function Sticky() {
  return (
    <div style={{ display: 'flex', inlineSize: 'var(--ts-layout-narrow)', blockSize: 'var(--ts-layout-side)' }}>
      <Surface level="card">
        <View>
          <Group axis="column" gap="inset">
            <Layer place="sticky" side="top">
              <Rows>
                <Row>Stuck to the top</Row>
              </Rows>
            </Layer>
            <Rows>
              {CHAPTERS.map((chapter) => (
                <Row key={chapter}>{chapter}</Row>
              ))}
            </Rows>
            <Layer place="sticky" side="bottom" align="center">
              <div {...LAYER_CONTENT}>
                <Track look="float" share="content">
                  <Box look="ghost">Floats at the bottom</Box>
                </Track>
              </div>
            </Layer>
          </Group>
        </View>
      </Surface>
    </div>
  )
}

function Stacked({ open }: { readonly open?: boolean }) {
  return (
    <Layer place="corner" side="bottom" align="end" stack data-open={open ? '' : undefined}>
      {TOASTS.map((toast, index) => (
        <div key={toast} {...standInStack(index, index * TOAST_HEIGHT)}>
          <Surface level="popup" width="narrow">
            {toast}
          </Surface>
        </div>
      ))}
    </Layer>
  )
}

export function Stack() {
  return (
    <Group axis="column">
      <Window>
        <Stacked />
      </Window>
      <Window>
        <Stacked open />
      </Window>
      <Window narrow>
        <Stacked />
      </Window>
    </Group>
  )
}
