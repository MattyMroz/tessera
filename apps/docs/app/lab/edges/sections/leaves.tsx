'use client'

import { Leaves, type LeafBar, type LayoutNode, type LeavesLayout, type LeavesLook, type LeavesPanes } from '@mattymroz/tessera/leaves'
import { Text } from '@mattymroz/tessera/text'
import Layers from 'lucide-react/icons/layers'
import Square from 'lucide-react/icons/square'
import { useState, type ReactNode } from 'react'
import { LABELS } from '../../../../site/leaves/labels'
import { Edge, LONG } from '../edge'

const MANY = Array.from({ length: 12 }, (_, index) => `Panel ${index + 1}`)
const SMALL = { width: 96, height: 64 }

function content(text: string): ReactNode {
  return (
    <div className="p-group">
      <Text as="p">{text}</Text>
    </div>
  )
}

function panesFrom(titles: readonly string[]): LeavesPanes {
  const sides = titles.map((title) => [title, { title, icon: <Layers />, min: SMALL, closable: true, children: content(title) }] as const)
  return { main: { title: 'Main', icon: <Square />, min: { width: 120, height: 80 }, children: content('Main') }, ...Object.fromEntries(sides) }
}

function leaf(id: string, panes: readonly string[], bar: LeafBar = 'labels'): LayoutNode {
  return { type: 'leaf', id, panes, active: panes[0] ?? '', bar }
}

function beside(sizes: readonly number[], children: readonly LayoutNode[], axis: 'columns' | 'rows' = 'columns'): LeavesLayout {
  return { version: 1, main: 'main', root: { type: 'split', id: 'window', axis, sizes, children } }
}

const MAIN = leaf('centre', ['main'], 'hidden')

function Sample({ panes, start, look }: { readonly panes: LeavesPanes; readonly start: LeavesLayout; readonly look?: LeavesLook }) {
  const [layout, setLayout] = useState(start)
  return (
    <div className="h-56 w-full">
      <Leaves layout={layout} onLayoutChange={setLayout} panes={panes} labels={LABELS} {...(look ? { look } : {})} />
    </div>
  )
}

const LONG_PANES = panesFrom([LONG, 'A', 'Notes'])
const MANY_PANES = panesFrom([LONG, ...MANY])

export function LeavesOverflow({ text }: { readonly text: string }) {
  const panes = panesFrom([text, `${text} `])
  return <Sample panes={panes} start={beside([0.5, 0.5], [leaf('side', [text, `${text} `]), MAIN])} />
}

export function LeavesEdge() {
  return (
    <Edge data-edge-component="leaves" title="Leaves">
      <Sample panes={LONG_PANES} start={beside([0.3, 0.4, 0.3], [leaf('left', [LONG]), MAIN, leaf('right', ['A', 'Notes'])])} />
      <Sample panes={MANY_PANES} start={beside([0.5, 0.5], [MAIN, leaf('foot', [LONG, ...MANY])], 'rows')} look="joined" />
      <Sample panes={MANY_PANES} start={beside([0.4, 0.6], [leaf('left', MANY, 'icons'), MAIN])} look="drawers" />
      <Sample panes={LONG_PANES} start={{ version: 1, main: 'main', root: MAIN }} />
    </Edge>
  )
}
