'use client'

import { ChipGroup, type ChipOption } from '@mattymroz/tessera/chip-group'
import File from 'lucide-react/icons/file'
import * as demos from '../../../../content/chip-group/demos'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const ADDRESS = 'https://mangashift.com/projects/7f3a9c2e/chapters/0012/pages/0003/bubbles?highlight=translation-review'
const SHORT: readonly ChipOption[] = [
  { value: 'a', label: 'A' },
  { value: 'icon', label: 'With an icon', icon: <File />, trail: 128 },
  { value: 'off', label: 'Not available', disabled: true },
]
const WIDE: readonly ChipOption[] = [
  { value: 'long', label: LONG, icon: <File />, trail: 24 },
  { value: 'address', label: ADDRESS },
  { value: 'a', label: 'A' },
]
const MANY: readonly ChipOption[] = Array.from({ length: 100 }, (_, index) => ({ value: String(index + 1), label: `Page ${index + 1}` }))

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

export function ChipGroupEdge() {
  return (
    <>
      <Shelf />
      <Edge data-edge-component="chip-group" title="Chip group">
        {SIZES.map((size) => (
          <div key={size} className="flex w-full flex-col gap-inset">
            <ChipGroup aria-label={`Size ${size}`} size={size} options={SHORT} defaultValue={['a']} />
            <ChipGroup aria-label={`Size ${size} with checks`} variant="check" size={size} options={SHORT} defaultValue={['icon']} />
          </div>
        ))}
        <div className="w-full">
          <ChipGroup aria-label="Long names" options={WIDE} defaultValue={['long']} />
        </div>
        <div className="w-full">
          <ChipGroup aria-label="Long names with checks" variant="check" options={WIDE} defaultValue={['address']} />
        </div>
        <div className="w-full">
          <ChipGroup aria-label="One hundred folded" options={MANY} defaultValue={['60', '61']} max={5} moreLabel={(hidden) => `${hidden} more`} lessLabel="Show less" />
        </div>
        <div className="w-full">
          <ChipGroup aria-label="One hundred in a line" layout="line" options={MANY} defaultValue={['2']} />
        </div>
        <div className="w-full">
          <ChipGroup aria-label="Long names in a line" layout="line" options={WIDE} />
        </div>
      </Edge>
    </>
  )
}
