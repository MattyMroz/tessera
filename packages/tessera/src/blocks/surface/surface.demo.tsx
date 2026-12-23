'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { Mark } from '@mattymroz/tessera/blocks/mark'
import { ring } from '@mattymroz/tessera/blocks/ring'
import { Surface, SURFACE_INSETS, SURFACE_LEVELS, SURFACE_WIDTHS } from '@mattymroz/tessera/blocks/surface'
import { Text } from '@mattymroz/tessera/blocks/text'
import { Button } from '@mattymroz/tessera/button'
import Copy from 'lucide-react/icons/copy'
import FileJson from 'lucide-react/icons/file-json'
import PanelLeft from 'lucide-react/icons/panel-left'
import { Icon } from '@mattymroz/tessera/icon'

const MARK = <Mark look="check" frame="circle" height="inner" data-chosen="" aria-hidden="true" />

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

export function Bars() {
  return (
    <Group>
      <Surface
        level="flat"
        width="narrow"
        bar={
          <>
            <Icon>
              <FileJson />
            </Icon>
            <Text kind="label">chapter-12.json</Text>
            <Button variant="ghost" icon={<Copy />} label="Copy the file" />
          </>
        }
      >
        A name, and a button at the end
      </Surface>
      <Surface
        level="card"
        width="narrow"
        bar={
          <>
            <Button variant="ghost" icon={<PanelLeft />} label="Hide the list" />
            <Text kind="label">Library</Text>
            <Button variant="ghost">Edit</Button>
          </>
        }
      >
        Buttons at both ends
      </Surface>
    </Group>
  )
}

export function Corners() {
  return (
    <Surface level="card" width="medium">
      <Surface level="flat" cut corner={MARK}>
        A sign stands in a hole of its own at the corner
      </Surface>
      <Surface {...ring('around')} level="flat" tabIndex={0} role="checkbox" aria-checked={false} data-press="" corner={MARK}>
        Without the hole the sign is gone
      </Surface>
      <Surface {...ring('around')} level="flat" tabIndex={0} role="checkbox" aria-checked data-press="" cut corner={MARK}>
        Chosen
      </Surface>
      <Surface {...ring('around')} level="flat" role="checkbox" aria-checked aria-disabled="true" data-press="" cut corner={MARK}>
        Chosen, and nothing can change it
      </Surface>
    </Surface>
  )
}

export function Widths() {
  return SURFACE_WIDTHS.map((width) => (
    <Surface key={width} level="flat" width={width}>
      {width}
    </Surface>
  ))
}
