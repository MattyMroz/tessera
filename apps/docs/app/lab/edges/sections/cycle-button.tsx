'use client'

import { Button } from '@mattymroz/tessera/button'
import { CycleButton, type CycleMode } from '@mattymroz/tessera/cycle-button'
import File from 'lucide-react/icons/file'
import Folder from 'lucide-react/icons/folder'
import * as demos from '../../../../content/cycle-button/demos'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const VARIANTS = ['solid', 'soft', 'outline', 'raised', 'ghost'] as const
const TWO = [
  { value: 'file', label: 'File', icon: <File /> },
  { value: 'folder', label: 'Folder', icon: <Folder /> },
] as const satisfies readonly CycleMode[]
const WIDE = [
  { value: 'a', label: 'A' },
  { value: 'long', label: LONG },
  { value: 'b', label: 'B', icon: <File /> },
  { value: 'c', label: 'C' },
] as const satisfies readonly CycleMode[]

function Shelf() {
  return (
    <div data-testid="shelf" className="flex w-160 flex-wrap items-start justify-center gap-card">
      {Object.entries(demos).map(([name, Demo]) => (
        <div key={name} data-demo={name} className="flex w-full flex-wrap justify-center gap-card p-4">
          <Demo />
        </div>
      ))}
    </div>
  )
}

export function CycleButtonEdge() {
  return (
    <>
      <Shelf />
      <Edge data-edge-component="cycle-button" title="Cycle button">
        {SIZES.map((size) => (
          <div key={size} className="flex w-full items-center gap-group">
            <CycleButton aria-label={`Kind ${size}`} size={size} modes={TWO} />
            <CycleButton aria-label={`Kind ${size} as an icon`} size={size} modes={TWO} iconOnly />
            <Button size={size} variant="soft">
              Button
            </Button>
          </div>
        ))}
        {VARIANTS.map((variant) => (
          <CycleButton key={variant} aria-label={`Kind ${variant}`} variant={variant} modes={TWO} defaultValue="folder" />
        ))}
        <CycleButton aria-label="Long name" modes={WIDE} defaultValue="long" />
        <CycleButton aria-label="Short beside a long name" modes={WIDE} />
        <CycleButton aria-label="Disabled" disabled modes={TWO} />
      </Edge>
    </>
  )
}
