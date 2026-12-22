'use client'

import { MenuItem, MenuSeparator } from '@mattymroz/tessera/menu'
import { Text } from '@mattymroz/tessera/text'
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarItem, ToolbarMenu, ToolbarSeparator, ToolbarToggle } from '@mattymroz/tessera/toolbar'
import AlignCenter from 'lucide-react/icons/align-center'
import AlignLeft from 'lucide-react/icons/align-left'
import AlignRight from 'lucide-react/icons/align-right'
import Bold from 'lucide-react/icons/bold'
import EllipsisVertical from 'lucide-react/icons/ellipsis-vertical'
import Grid3x3 from 'lucide-react/icons/grid-3x3'
import Italic from 'lucide-react/icons/italic'
import MessageSquare from 'lucide-react/icons/message-square'
import MousePointer2 from 'lucide-react/icons/mouse-pointer-2'
import Redo2 from 'lucide-react/icons/redo-2'
import Ruler from 'lucide-react/icons/ruler'
import Share2 from 'lucide-react/icons/share-2'
import Type from 'lucide-react/icons/type'
import Underline from 'lucide-react/icons/underline'
import Undo2 from 'lucide-react/icons/undo-2'
import ZoomIn from 'lucide-react/icons/zoom-in'
import ZoomOut from 'lucide-react/icons/zoom-out'
import { useState } from 'react'

const TOOLS = [
  { value: 'select', label: 'Select', shortcut: 'V', icon: <MousePointer2 /> },
  { value: 'comment', label: 'Comment', shortcut: 'C', icon: <MessageSquare /> },
  { value: 'text', label: 'Add text', shortcut: 'T', icon: <Type /> },
  { value: 'ruler', label: 'Measure', shortcut: 'M', icon: <Ruler /> },
]
const ALIGNMENTS = [
  { value: 'left', label: 'Align left', icon: <AlignLeft /> },
  { value: 'center', label: 'Align center', icon: <AlignCenter /> },
  { value: 'right', label: 'Align right', icon: <AlignRight /> },
]
const ALIGN_CLASS: Record<string, string> = { left: 'text-left', center: 'text-center', right: 'text-right' }

export function Preview() {
  return (
    <Toolbar aria-label="Canvas">
      <ToolbarGroup aria-label="Tool" defaultValue="select">
        {TOOLS.map((tool) => (
          <ToolbarItem key={tool.value} {...tool} />
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarToggle label="Show grid" shortcut="G" icon={<Grid3x3 />} />
      <ToolbarSeparator />
      <ToolbarButton label="Undo" shortcut="Ctrl+Z" icon={<Undo2 />} />
      <ToolbarButton label="Redo" shortcut="Ctrl+Y" icon={<Redo2 />} disabled />
      <ToolbarSeparator />
      <ToolbarMenu label="More" icon={<EllipsisVertical />}>
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">Delete</MenuItem>
      </ToolbarMenu>
    </Toolbar>
  )
}

export function Raised() {
  return (
    <Toolbar aria-label="Floating tools">
      <ToolbarGroup aria-label="Floating tool" defaultValue="comment">
        {TOOLS.map((tool) => (
          <ToolbarItem key={tool.value} {...tool} />
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton label="Undo" icon={<Undo2 />} />
    </Toolbar>
  )
}

export function Solid() {
  return (
    <Toolbar plate="solid" aria-label="Tools with a strong plate">
      <ToolbarGroup aria-label="Tool with a strong plate" defaultValue="comment">
        {TOOLS.map((tool) => (
          <ToolbarItem key={tool.value} {...tool} />
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton label="Undo" icon={<Undo2 />} />
    </Toolbar>
  )
}

export function Track() {
  return (
    <Toolbar variant="track" aria-label="Tools in a track">
      <ToolbarGroup aria-label="Tool in a track" defaultValue="comment">
        {TOOLS.map((tool) => (
          <ToolbarItem key={tool.value} {...tool} />
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton label="Undo" icon={<Undo2 />} />
    </Toolbar>
  )
}

export function Bare() {
  return (
    <Toolbar variant="bare" aria-label="Tools on the page">
      <ToolbarGroup aria-label="Tool on the page" defaultValue="comment">
        {TOOLS.map((tool) => (
          <ToolbarItem key={tool.value} {...tool} />
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton label="Undo" icon={<Undo2 />} />
    </Toolbar>
  )
}

export function Rail() {
  return (
    <Toolbar orientation="vertical" aria-label="Side tools">
      <ToolbarGroup aria-label="Side tool" defaultValue="select">
        {TOOLS.map((tool) => (
          <ToolbarItem key={tool.value} {...tool} />
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton label="Zoom in" shortcut="Ctrl++" icon={<ZoomIn />} />
      <ToolbarButton label="Zoom out" shortcut="Ctrl+-" icon={<ZoomOut />} />
    </Toolbar>
  )
}

export function Formatting() {
  const [align, setAlign] = useState('left')
  return (
    <div className="flex w-full max-w-80 flex-col items-center gap-card">
      <Toolbar aria-label="Text format" variant="track">
        <ToolbarToggle label="Bold" shortcut="Ctrl+B" icon={<Bold />} defaultPressed />
        <ToolbarToggle label="Italic" shortcut="Ctrl+I" icon={<Italic />} />
        <ToolbarToggle label="Underline" shortcut="Ctrl+U" icon={<Underline />} />
        <ToolbarSeparator />
        <ToolbarGroup aria-label="Alignment" value={align} onValueChange={setAlign}>
          {ALIGNMENTS.map((item) => (
            <ToolbarItem key={item.value} {...item} />
          ))}
        </ToolbarGroup>
      </Toolbar>
      <div className={ALIGN_CLASS[align]}>
        <Text as="p">Our spring release is about the details people touch every day: faster search and calmer notifications.</Text>
      </div>
    </div>
  )
}

export function WithNames() {
  return (
    <Toolbar aria-label="Document">
      <ToolbarButton label="Undo" icon={<Undo2 />} />
      <ToolbarButton label="Redo" icon={<Redo2 />} />
      <ToolbarSeparator />
      <ToolbarToggle label="Comments" showLabel icon={<MessageSquare />} />
      <ToolbarButton label="Share" showLabel icon={<Share2 />} />
    </Toolbar>
  )
}
