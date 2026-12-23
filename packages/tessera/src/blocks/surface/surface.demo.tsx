'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { Surface, SURFACE_INSETS, SURFACE_LEVELS, SURFACE_WIDTHS } from '@mattymroz/tessera/blocks/surface'

export function Preview() {
  return (
    <Group columns="fit">
      {SURFACE_LEVELS.map((level) => (
        <Surface key={level} level={level}>
          {level}
        </Surface>
      ))}
      <Surface level="flat" tone="danger">
        danger
      </Surface>
    </Group>
  )
}

export function Insets() {
  return (
    <Group columns="fit">
      {SURFACE_INSETS.map((inset) => (
        <Surface key={inset} level="flat" inset={inset}>
          {inset}
        </Surface>
      ))}
      <Surface level="flat" edge="flush">
        flush
      </Surface>
      <Surface level="card" mode="dark">
        dark
      </Surface>
    </Group>
  )
}

export function Widths() {
  return SURFACE_WIDTHS.map((width) => (
    <Surface key={width} level="flat" width={width}>
      {width}
    </Surface>
  ))
}
