'use client'

import { Card } from '@mattymroz/tessera/card'
import { Toggle } from '@mattymroz/tessera/toggle'
import Bold from 'lucide-react/icons/bold'
import Grid3x3 from 'lucide-react/icons/grid-3x3'
import Italic from 'lucide-react/icons/italic'
import Magnet from 'lucide-react/icons/magnet'
import Pin from 'lucide-react/icons/pin'
import Star from 'lucide-react/icons/star'
import Underline from 'lucide-react/icons/underline'
import { useState } from 'react'

const FILTERS = ['Unread', 'With files', 'From my team']
const FILES = ['Cover letter', 'Spring budget', 'Meeting notes']

export function Preview() {
  return (
    <>
      <div className="flex gap-inset">
        <Toggle aria-label="Bold" icon={<Bold />} defaultPressed />
        <Toggle aria-label="Italic" icon={<Italic />} />
        <Toggle aria-label="Underline" icon={<Underline />} />
      </div>
      <Toggle icon={<Grid3x3 />} defaultPressed>
        Show grid
      </Toggle>
      <Toggle icon={<Magnet />}>Snap to grid</Toggle>
    </>
  )
}

export function Soft() {
  return (
    <>
      <Toggle aria-label="Bold" icon={<Bold />} defaultPressed />
      <Toggle aria-label="Italic" icon={<Italic />} />
      <Toggle icon={<Grid3x3 />} defaultPressed>
        Show grid
      </Toggle>
    </>
  )
}

export function Solid() {
  return (
    <>
      <Toggle variant="solid" aria-label="Bold" icon={<Bold />} defaultPressed />
      <Toggle variant="solid" aria-label="Italic" icon={<Italic />} />
      <Toggle variant="solid" icon={<Grid3x3 />} defaultPressed>
        Show grid
      </Toggle>
    </>
  )
}

export function Outline() {
  return (
    <>
      <Toggle variant="outline" defaultPressed>
        Unread
      </Toggle>
      <Toggle variant="outline">With files</Toggle>
      <Toggle variant="outline">From my team</Toggle>
    </>
  )
}

export function Glyph() {
  return (
    <>
      <Toggle variant="glyph" aria-label="Star" icon={<Star />} defaultPressed />
      <Toggle variant="glyph" aria-label="Star the draft" icon={<Star />} />
      <Toggle variant="glyph" aria-label="Pin" icon={<Pin />} defaultPressed />
      <Toggle variant="glyph" aria-label="Pin the draft" icon={<Pin />} />
    </>
  )
}

export function Filters() {
  const [chosen, setChosen] = useState(['Unread'])
  return (
    <div className="flex flex-col items-center gap-group">
      <div role="group" aria-label="Filters" className="flex flex-wrap justify-center gap-inset">
        {FILTERS.map((filter) => (
          <Toggle
            key={filter}
            variant="outline"
            pressed={chosen.includes(filter)}
            onPressedChange={(on) => setChosen(on ? [...chosen, filter] : chosen.filter((other) => other !== filter))}
          >
            {filter}
          </Toggle>
        ))}
      </div>
      <span>{chosen.length === 0 ? 'Every message is shown' : `Shown: ${chosen.join(', ')}`}</span>
    </div>
  )
}

export function Starred() {
  return (
    <Card>
      <div className="flex w-56 flex-col gap-inset">
        {FILES.map((file, index) => (
          <div key={file} className="flex items-center justify-between gap-group">
            <span>{file}</span>
            <Toggle variant="glyph" aria-label={`Star ${file}`} icon={<Star />} defaultPressed={index === 0} />
          </div>
        ))}
      </div>
    </Card>
  )
}
