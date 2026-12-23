'use client'

import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { Toolbar, type ToolbarItem } from '@mattymroz/tessera/toolbar'
import AlignCenter from 'lucide-react/icons/align-center'
import AlignLeft from 'lucide-react/icons/align-left'
import AlignRight from 'lucide-react/icons/align-right'
import Bold from 'lucide-react/icons/bold'
import Grid3x3 from 'lucide-react/icons/grid-3x3'
import Image from 'lucide-react/icons/image'
import Italic from 'lucide-react/icons/italic'
import Link from 'lucide-react/icons/link'
import List from 'lucide-react/icons/list'
import MessageSquare from 'lucide-react/icons/message-square'
import MousePointer2 from 'lucide-react/icons/mouse-pointer-2'
import Quote from 'lucide-react/icons/quote'
import Redo2 from 'lucide-react/icons/redo-2'
import Ruler from 'lucide-react/icons/ruler'
import Strikethrough from 'lucide-react/icons/strikethrough'
import Type from 'lucide-react/icons/type'
import Underline from 'lucide-react/icons/underline'
import Undo2 from 'lucide-react/icons/undo-2'
import { useState } from 'react'

const TOOLS: readonly ToolbarItem[] = [
  { id: 'select', title: 'Select', icon: <MousePointer2 />, shortcut: 'V' },
  { id: 'comment', title: 'Comment', icon: <MessageSquare />, shortcut: 'C' },
  { id: 'text', title: 'Add text', icon: <Type />, shortcut: 'T' },
  { id: 'ruler', title: 'Measure', icon: <Ruler />, shortcut: 'M' },
]

const ALIGNMENTS: readonly ToolbarItem[] = [
  { id: 'left', title: 'Align left', icon: <AlignLeft /> },
  { id: 'center', title: 'Align center', icon: <AlignCenter /> },
  { id: 'right', title: 'Align right', icon: <AlignRight /> },
]

const STYLES = [
  { id: 'bold', title: 'Bold', icon: <Bold />, shortcut: 'Mod+B' },
  { id: 'italic', title: 'Italic', icon: <Italic />, shortcut: 'Mod+I' },
  { id: 'underline', title: 'Underline', icon: <Underline />, shortcut: 'Mod+U' },
  { id: 'strike', title: 'Strike through', icon: <Strikethrough /> },
] as const

export function Preview() {
  const [tool, setTool] = useState('comment')
  const [hasGrid, setGrid] = useState(false)
  const [steps, setSteps] = useState(0)
  return (
    <Group axis="column">
      <Toolbar
        label="Canvas"
        moreLabel="More tools"
        value={tool}
        onValueChange={setTool}
        items={[
          { title: 'Tool', items: TOOLS },
          { title: 'View', items: [{ id: 'grid', title: 'Show the grid', icon: <Grid3x3 />, shortcut: 'G', checked: hasGrid, onCheckedChange: setGrid }] },
          {
            title: 'History',
            items: [
              { id: 'undo', title: 'Undo', icon: <Undo2 />, shortcut: 'Mod+Z', onSelect: () => setSteps(steps - 1) },
              { id: 'redo', title: 'Redo', icon: <Redo2 />, shortcut: 'Mod+Shift+Z', disabled: steps === 0, onSelect: () => setSteps(steps + 1) },
            ],
          },
        ]}
      />
      <Text quiet>{`Tool: ${tool}, grid: ${hasGrid ? 'on' : 'off'}, steps back: ${-steps}`}</Text>
    </Group>
  )
}

export function InRow() {
  return <Toolbar label="Tools" moreLabel="More tools" defaultValue="select" items={TOOLS} />
}

export function Formatting() {
  const [styles, setStyles] = useState<readonly string[]>(['bold'])
  const [alignment, setAlignment] = useState('left')
  const [added, setAdded] = useState('nothing')
  const toggle = (id: string, isOn: boolean): void => setStyles(isOn ? [...styles, id] : styles.filter((one) => one !== id))
  return (
    <Card title="Notes for the letterer" description={`Added last: ${added}`}>
      <Toolbar
        label="Text"
        moreLabel="More about the text"
        value={alignment}
        onValueChange={setAlignment}
        items={[
          { title: 'Style', items: STYLES.map((style) => ({ ...style, checked: styles.includes(style.id), onCheckedChange: (isOn) => toggle(style.id, isOn) })) },
          { title: 'Alignment', items: ALIGNMENTS },
          {
            title: 'Add',
            items: [
              { id: 'link', title: 'Link', icon: <Link />, shortcut: 'Mod+K', onSelect: () => setAdded('a link') },
              { id: 'list', title: 'List', icon: <List />, onSelect: () => setAdded('a list') },
              { id: 'quote', title: 'Quote', icon: <Quote />, onSelect: () => setAdded('a quote') },
              { id: 'image', title: 'Image', icon: <Image />, onSelect: () => setAdded('an image') },
            ],
          },
        ]}
      />
      <Text>The first balloon needs more air. Keep the sound of the rain small, and let it run off the page.</Text>
    </Card>
  )
}

export function Words() {
  return (
    <Toolbar
      label="Chapter"
      moreLabel="More about the chapter"
      items={[
        { id: 'undo', title: 'Undo', icon: <Undo2 />, onSelect: () => undefined },
        { title: 'Chapter', items: ['Share', 'Export', 'Rename'].map((title) => ({ id: title, title, onSelect: () => undefined })) },
      ]}
    />
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Toolbar label="Only one tool" moreLabel="More" items={TOOLS.slice(0, 1)} />
      <Toolbar label="Tools that are off" moreLabel="More" defaultValue="comment" items={TOOLS.map((tool) => ({ ...tool, disabled: true }))} />
      <Toolbar
        label="Too many tools"
        moreLabel="More tools"
        items={Array.from({ length: 6 }, (_, group) => ({
          title: `Group ${group + 1}`,
          items: Array.from({ length: 9 }, (_, index) => ({ id: `${group}-${index}`, title: `Tool ${group * 9 + index + 1}`, icon: <Ruler />, onSelect: () => undefined })),
        }))}
      />
    </Group>
  )
}
