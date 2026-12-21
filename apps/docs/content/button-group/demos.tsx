'use client'

import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@mattymroz/tessera/menu'
import ChevronDown from 'lucide-react/icons/chevron-down'
import Crop from 'lucide-react/icons/crop'
import Minus from 'lucide-react/icons/minus'
import Plus from 'lucide-react/icons/plus'
import Redo2 from 'lucide-react/icons/redo-2'
import Undo2 from 'lucide-react/icons/undo-2'
import X from 'lucide-react/icons/x'
import { useRef, useState } from 'react'

export function Preview() {
  return (
    <>
      <ButtonGroup variant="track" aria-label="Edit the picture">
        <Button aria-label="Undo" icon={<Undo2 />} />
        <Button aria-label="Redo" icon={<Redo2 />} />
        <Button icon={<Crop />}>Crop</Button>
      </ButtonGroup>
      <ButtonGroup variant="joined" aria-label="Pages">
        <Button variant="raised">First</Button>
        <Button variant="raised">Previous</Button>
        <Button variant="raised">Next</Button>
      </ButtonGroup>
    </>
  )
}

export function Track() {
  return (
    <ButtonGroup variant="track" aria-label="Pages">
      <Button>First</Button>
      <Button>Previous</Button>
      <Button>Next</Button>
    </ButtonGroup>
  )
}

export function Soft() {
  return (
    <ButtonGroup variant="joined" aria-label="Pages">
      <Button variant="soft">First</Button>
      <Button variant="soft">Previous</Button>
      <Button variant="soft">Next</Button>
    </ButtonGroup>
  )
}

export function Raised() {
  return (
    <ButtonGroup variant="joined" aria-label="Pages">
      <Button variant="raised">First</Button>
      <Button variant="raised">Previous</Button>
      <Button variant="raised">Next</Button>
    </ButtonGroup>
  )
}

export function Outline() {
  return (
    <ButtonGroup variant="joined" aria-label="Pages">
      <Button variant="outline">First</Button>
      <Button variant="outline">Previous</Button>
      <Button variant="outline">Next</Button>
    </ButtonGroup>
  )
}

export function Split() {
  const group = useRef<HTMLDivElement>(null)
  return (
    <ButtonGroup variant="joined" aria-label="Export" ref={group}>
      <Button variant="solid">Export</Button>
      <Menu>
        <MenuTrigger variant="solid" aria-label="More ways to export" icon={<ChevronDown />} />
        <MenuContent anchor={group} width="trigger">
          <MenuItem>PDF</MenuItem>
          <MenuItem>Images</MenuItem>
        </MenuContent>
      </Menu>
    </ButtonGroup>
  )
}

export function Zoom() {
  const [zoom, setZoom] = useState(100)
  return (
    <ButtonGroup variant="track" aria-label="Zoom">
      <Button aria-label="Zoom out" icon={<Minus />} aria-disabled={zoom === 25} onClick={() => setZoom(zoom - 25)} />
      <Button onClick={() => setZoom(100)}>
        <span className="inline-block w-9">{zoom}%</span>
      </Button>
      <Button aria-label="Zoom in" icon={<Plus />} aria-disabled={zoom === 200} onClick={() => setZoom(zoom + 25)} />
    </ButtonGroup>
  )
}

export function Filter() {
  const filter = useRef<HTMLButtonElement>(null)
  const [count, setCount] = useState(2)
  const clear = () => {
    setCount(0)
    filter.current?.focus()
  }
  return (
    <ButtonGroup variant="joined" aria-label="Filter">
      <Button ref={filter} variant="raised" onClick={() => setCount(2)}>
        {count === 0 ? 'Filter' : `Filter · ${count}`}
      </Button>
      {count > 0 && <Button variant="raised" aria-label="Clear the filter" icon={<X />} onClick={clear} />}
    </ButtonGroup>
  )
}
