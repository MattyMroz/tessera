'use client'

import { Leaves, type LeavesLayout, type LeavesPanes } from '@mattymroz/tessera/leaves'
import Layers from 'lucide-react/icons/layers'
import { useState } from 'react'
import { LeavesEdge, LeavesOverflow } from '../../../lab/edges/sections/leaves'
import { TEXTS } from '../../../lab/edges/overflow-texts'
import { LABELS } from '../../../../site/leaves/labels'

const HUNDRED = Array.from({ length: 100 }, (_, index) => `Panel ${index + 1}`)
const PANES: LeavesPanes = {
  main: { title: 'Main', icon: <Layers />, children: 'Main' },
  ...Object.fromEntries(HUNDRED.map((title) => [title, { title, icon: <Layers />, closable: true, children: title }])),
}
const START: LeavesLayout = {
  version: 1,
  main: 'main',
  root: {
    type: 'split',
    id: 'window',
    axis: 'columns',
    sizes: [0.5, 0.5],
    children: [
      { type: 'leaf', id: 'side', panes: HUNDRED, active: 'Panel 60', bar: 'labels' },
      { type: 'leaf', id: 'centre', panes: ['main'], active: 'main', bar: 'hidden' },
    ],
  },
}

function Hundred() {
  const [layout, setLayout] = useState(START)
  return (
    <div id="hundred" className="h-72 w-full">
      <Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} labels={LABELS} />
    </div>
  )
}

export default function Page() {
  return (
    <div className="flex flex-col gap-8 p-card">
      <Hundred />
      <LeavesEdge />
      <div data-overflow-component="leaves" className="flex flex-wrap items-start gap-inset">
        {TEXTS.map(([kind, text]) => (
          <div key={kind} data-overflow-case={kind} className="w-30">
            <LeavesOverflow text={text} />
          </div>
        ))}
      </div>
    </div>
  )
}
