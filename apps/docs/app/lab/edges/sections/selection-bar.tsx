'use client'

import { SelectionBar } from '@mattymroz/tessera/selection-bar'
import { Text } from '@mattymroz/tessera/text'
import { ToolbarButton } from '@mattymroz/tessera/toolbar'
import Archive from 'lucide-react/icons/archive'
import Download from 'lucide-react/icons/download'
import * as demos from '../../../../content/selection-bar/demos'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

function ignore() {
  return undefined
}

function chosenOf(count: number) {
  return `${count} selected`
}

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

export function SelectionBarEdge() {
  return (
    <>
      <Shelf />
      <Edge data-edge-component="selection-bar" title="Selection bar">
        {SIZES.map((size) => (
          <div key={size} className="w-full">
            <SelectionBar variant="raised" size={size} aria-label={`Bar ${size}`} count={3} total={128} label={chosenOf} clearLabel="Clear" onClear={ignore}>
              <ToolbarButton label="Download" icon={<Download />} />
              <ToolbarButton label="Archive" showLabel icon={<Archive />} />
            </SelectionBar>
          </div>
        ))}
        <div className="w-full">
          <SelectionBar variant="raised" aria-label="Long bar" count={128000} total={128000} label={(count) => `${count} ${LONG}`} clearLabel="Clear" onClear={ignore}>
            <ToolbarButton label={LONG} showLabel icon={<Download />} />
          </SelectionBar>
        </div>
        <div className="w-full">
          <SelectionBar aria-label="Bare bar" count={1} total={9} label={chosenOf} clearLabel="Clear" onClear={ignore} rest={<Text>Nothing chosen</Text>}>
            <ToolbarButton label="Download" icon={<Download />} />
          </SelectionBar>
        </div>
        <div className="w-full">
          <SelectionBar aria-label="Nothing chosen" count={0} total={9} label={chosenOf} clearLabel="Clear" onClear={ignore} rest={<Text>{LONG}</Text>}>
            <ToolbarButton label="Download" icon={<Download />} />
          </SelectionBar>
        </div>
      </Edge>
    </>
  )
}
