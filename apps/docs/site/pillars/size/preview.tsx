'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Download from 'lucide-react/icons/download'
import Search from 'lucide-react/icons/search'
import { useRef } from 'react'
import { shown } from '../shape/corners'
import { Stage } from '../stage'
import { useReading } from '../use-reading'
import { SIZE_TITLES, SIZES, type Size } from './sizes'

const RANGES = ['Day', 'Week']

function readHeights(host: HTMLElement): readonly number[] {
  return Array.from(host.querySelectorAll('button[data-variant="solid"]'), (button) => button.getBoundingClientRect().height)
}

function Row({ size, height }: { readonly size: Size; readonly height: number | undefined }) {
  return (
    <li className="col-span-full grid grid-cols-subgrid items-center">
      <span className="flex flex-col">
        <Text variant="label">{SIZE_TITLES[size]}</Text>
        <Text variant="description">{height === undefined ? '' : `${shown(height)} px`}</Text>
      </span>
      <Button variant="solid" size={size} icon={<Download />}>
        Export
      </Button>
      <span className="hidden @md:block">
        <ToggleGroup aria-label={`Range, ${size}`} size={size} defaultValue="Week">
          {RANGES.map((range) => (
            <ToggleGroupItem key={range} value={range}>
              {range}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </span>
      <span className="hidden min-w-0 @xl:block">
        <Input aria-label={`Find, ${size}`} size={size} start={<Search />} placeholder="Find" />
      </span>
      <Switch size={size} defaultChecked aria-label={`Live, ${size}`} />
      <Checkbox size={size} defaultChecked aria-label={`Done, ${size}`} />
    </li>
  )
}

export function SizePreview() {
  const host = useRef<HTMLUListElement>(null)
  const heights = useReading(host, readHeights)
  return (
    <Stage height="large">
      <div className="@container w-full max-w-176">
        <ul
          ref={host}
          className="grid grid-cols-[2.5rem_repeat(3,max-content)] items-center justify-center gap-x-card gap-y-6 @md:grid-cols-[2.5rem_repeat(4,max-content)] @xl:grid-cols-[2.5rem_repeat(2,max-content)_8rem_repeat(2,max-content)] @xl:gap-x-6"
        >
          {SIZES.map((size, index) => (
            <Row key={size} size={size} height={heights?.[index]} />
          ))}
        </ul>
      </div>
    </Stage>
  )
}
