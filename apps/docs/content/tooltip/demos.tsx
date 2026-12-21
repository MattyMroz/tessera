'use client'

import { Button } from '@mattymroz/tessera/button'
import { Text } from '@mattymroz/tessera/text'
import { Tooltip, TooltipBar } from '@mattymroz/tessera/tooltip'
import Bold from 'lucide-react/icons/bold'
import Brush from 'lucide-react/icons/brush'
import Crop from 'lucide-react/icons/crop'
import Eraser from 'lucide-react/icons/eraser'
import Italic from 'lucide-react/icons/italic'
import Link2 from 'lucide-react/icons/link-2'
import MousePointer2 from 'lucide-react/icons/mouse-pointer-2'
import Redo2 from 'lucide-react/icons/redo-2'
import Save from 'lucide-react/icons/save'
import Underline from 'lucide-react/icons/underline'
import Undo2 from 'lucide-react/icons/undo-2'
import ZoomIn from 'lucide-react/icons/zoom-in'

const TOOLS = [
  { name: 'Select', icon: <MousePointer2 /> },
  { name: 'Crop to the selection', icon: <Crop /> },
  { name: 'Brush', icon: <Brush /> },
  { name: 'Erase the background', icon: <Eraser /> },
  { name: 'Zoom in', icon: <ZoomIn /> },
]
const FORMATS = [
  { name: 'Bold', icon: <Bold /> },
  { name: 'Italic', icon: <Italic /> },
  { name: 'Underline', icon: <Underline /> },
  { name: 'Add a link', icon: <Link2 /> },
]
const EDITS = [
  { name: 'Save', keys: 'Ctrl+S', icon: <Save /> },
  { name: 'Undo', keys: 'Ctrl+Z', icon: <Undo2 /> },
  { name: 'Redo', keys: 'Ctrl+Y', icon: <Redo2 /> },
]
const SIDES = [
  { side: 'top', name: 'Above' },
  { side: 'right', name: 'Right' },
  { side: 'bottom', name: 'Below' },
  { side: 'left', name: 'Left' },
] as const

export function Preview() {
  return (
    <>
      <Tooltip content="Saved 5 minutes ago">
        <Button variant="raised">Save</Button>
      </Tooltip>
      <div data-recipe="surface" data-level="raised" data-surface="" data-inset="inset" data-content="controls">
        <TooltipBar>
          {TOOLS.map(({ name, icon }) => (
            <Tooltip key={name} content={name}>
              <Button aria-label={name} icon={icon} />
            </Tooltip>
          ))}
        </TooltipBar>
      </div>
    </>
  )
}

export function Grows() {
  return (
    <TooltipBar appear="grow">
      {FORMATS.map(({ name, icon }) => (
        <Tooltip key={name} content={name}>
          <Button variant="soft" aria-label={name} icon={icon} />
        </Tooltip>
      ))}
    </TooltipBar>
  )
}

export function Slides() {
  return (
    <TooltipBar appear="slide">
      {FORMATS.map(({ name, icon }) => (
        <Tooltip key={name} content={name}>
          <Button variant="soft" aria-label={name} icon={icon} />
        </Tooltip>
      ))}
    </TooltipBar>
  )
}

export function Fades() {
  return (
    <TooltipBar appear="fade">
      {FORMATS.map(({ name, icon }) => (
        <Tooltip key={name} content={name}>
          <Button variant="soft" aria-label={name} icon={icon} />
        </Tooltip>
      ))}
    </TooltipBar>
  )
}

export function AtOnce() {
  return (
    <TooltipBar appear="none">
      {FORMATS.map(({ name, icon }) => (
        <Tooltip key={name} content={name}>
          <Button variant="soft" aria-label={name} icon={icon} />
        </Tooltip>
      ))}
    </TooltipBar>
  )
}

export function Plain() {
  return (
    <TooltipBar arrow={false}>
      {FORMATS.map(({ name, icon }) => (
        <Tooltip key={name} content={name}>
          <Button variant="soft" aria-label={name} icon={icon} />
        </Tooltip>
      ))}
    </TooltipBar>
  )
}

export function Shortcut() {
  return (
    <TooltipBar>
      {EDITS.map(({ name, keys, icon }) => (
        <Tooltip
          key={name}
          content={
            <>
              {name} <Text variant="kbd">{keys}</Text>
            </>
          }
        >
          <Button variant="soft" aria-label={name} icon={icon} />
        </Tooltip>
      ))}
    </TooltipBar>
  )
}

export function Rail() {
  return (
    <div data-recipe="surface" data-level="raised" data-surface="" data-inset="inset" data-content="controls">
      <TooltipBar orientation="vertical">
        {TOOLS.map(({ name, icon }) => (
          <Tooltip key={name} content={name}>
            <Button aria-label={name} icon={icon} />
          </Tooltip>
        ))}
      </TooltipBar>
    </div>
  )
}

export function Sides() {
  return SIDES.map(({ side, name }) => (
    <Tooltip key={side} side={side} content={`Opens on the ${side}`}>
      <Button variant="outline">{name}</Button>
    </Tooltip>
  ))
}
