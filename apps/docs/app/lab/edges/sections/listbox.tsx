'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Listbox, type ListboxEntry } from '@mattymroz/tessera/listbox'
import File from 'lucide-react/icons/file'
import * as demos from '../../../../content/listbox/demos'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const ADDRESS = 'https://mangashift.com/projects/7f3a9c2e/chapters/0012/pages/0003/bubbles?highlight=translation-review'
const SHORT: readonly ListboxEntry[] = [
  { value: 'a', label: 'A', icon: <File />, trail: '1' },
  { value: 'long', label: LONG, icon: <File />, trail: '24 pages' },
  { value: 'off', label: 'Not available', icon: <File />, disabled: true },
]
const SKEWED: readonly ListboxEntry[] = [
  { label: LONG, options: [{ value: 'address', label: ADDRESS }, { value: 'trail', label: LONG, trail: ADDRESS }] },
  { label: 'B', options: [{ value: 'b', label: 'B' }] },
]
const MANY: readonly ListboxEntry[] = Array.from({ length: 100 }, (_, index) => ({ value: String(index + 1), label: `Page ${index + 1}`, trail: `${index + 1}` }))
const FAR = ['58', '59', '60', '62']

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

export function ListboxEdge() {
  return (
    <>
    <Shelf />
    <Edge data-edge-component="listbox" title="Listbox">
      {SIZES.map((size) => (
        <div key={size} className="w-full">
          <Listbox aria-label={`Size ${size}`} size={size} options={SHORT} defaultValue="a" mark="check" />
        </div>
      ))}
      <div className="w-full">
        <Listbox aria-label="Many in a track" variant="track" multiple options={SKEWED} defaultValue={['address', 'trail', 'b']} />
      </div>
      <div className="w-full">
        <Card>
          <CardHeader level={3} title="One hundred rows" />
          <Listbox aria-label="One hundred rows" multiple options={MANY} defaultValue={FAR} maxHeight={200} />
        </Card>
      </div>
      <div className="w-full">
        <Listbox aria-label="One hundred rows in a track" variant="track" options={MANY} defaultValue="60" maxHeight={160} />
      </div>
      <div className="w-full">
        <Listbox aria-label="Disabled" disabled multiple options={SHORT} defaultValue={['a', 'long']} />
      </div>
      <div className="w-full">
        <Listbox aria-label="Empty" options={[]} empty={LONG} />
      </div>
    </Edge>
    </>
  )
}
