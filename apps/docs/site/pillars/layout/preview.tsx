'use client'

import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Slider } from '@mattymroz/tessera/slider'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState, type ReactNode } from 'react'
import { Scope } from '../paint'
import { Stage } from '../stage'
import { useReading } from '../use-reading'
import { IN_A_ROW, Islands } from './islands'

// ── Constants ─────────────────────────────────────────────────────────────────

const SHARE = { min: 40, max: 100, start: 100 }

const PLACES = [
  { name: 'Library', text: '128 books' },
  { name: 'Notes', text: '42 pages' },
  { name: 'Voices', text: '6 recordings' },
  { name: 'Archive', text: 'Since 2019' },
]

// ── Scene ─────────────────────────────────────────────────────────────────────

function Named({ name, children }: { readonly name: string; readonly children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-group">
      <Text variant="description">{name}</Text>
      {children}
    </div>
  )
}

function Tiles() {
  return (
    <Bento>
      {PLACES.map(({ name, text }) => (
        <BentoItem key={name}>
          <Card>
            <CardHeader level={3} title={name} description={text} />
          </Card>
        </BentoItem>
      ))}
    </Bento>
  )
}

function Panels() {
  return (
    <div className="h-28">
      <Splitter>
        <SplitterPanel share={2}>
          <Card>
            <CardHeader level={3} title="Chapters" description="Drag the edge" />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Chapters" />
        <SplitterPanel share={3}>
          <Card>
            <CardHeader level={3} title="Winter light" description="24 pages, translated" />
          </Card>
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

function widthOf(host: HTMLElement): number {
  return host.clientWidth
}

export function LayoutPreview() {
  const host = useRef<HTMLDivElement>(null)
  const [share, setShare] = useState(SHARE.start)
  const room = useReading(host, widthOf) ?? 0
  return (
    <div className="flex flex-col gap-card">
      <Stage height="large">
        <div ref={host} className="flex min-h-176 w-full justify-center">
          <Scope values={{ '--_wide': `${share}%` }} paint={{ width: '--_wide' }} className="flex min-w-0 flex-col gap-card">
            <Named name="Bento: tiles">
              <Tiles />
            </Named>
            <Named name="Splitter: panels">
              <Panels />
            </Named>
            <Named name="Leaves: islands">
              <Islands start={IN_A_ROW} height="h-44" />
            </Named>
          </Scope>
        </div>
      </Stage>
      <div className="w-72 max-w-full">
        <Slider label="Room" min={SHARE.min} max={SHARE.max} value={share} onValueChange={setShare} format={(value) => `${Math.round((room * value) / 100)} px`} />
      </div>
    </div>
  )
}
