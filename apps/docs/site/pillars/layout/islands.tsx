'use client'

import { Leaves, type LeavesLabels, type LeavesLayout, type LeavesPanes } from '@mattymroz/tessera/leaves'
import { Text } from '@mattymroz/tessera/text'
import FileText from 'lucide-react/icons/file-text'
import ImageIcon from 'lucide-react/icons/image'
import Layers from 'lucide-react/icons/layers'
import { useState, type ReactNode } from 'react'

// ── Constants ─────────────────────────────────────────────────────────────────

const LABELS: LeavesLabels = {
  tabs: 'Panels',
  menu: 'Panel menu',
  moveLeft: 'Move left',
  moveRight: 'Move right',
  moveUp: 'Move up',
  moveDown: 'Move down',
  join: 'Add as a tab to',
  swap: 'Swap with',
  open: 'Open',
  close: 'Close',
  asTab: 'Tab',
  asSwap: 'Swap',
  dirty: (title) => `${title}, not saved`,
  moved: (title) => `${title} moved`,
  opened: (title) => `${title} is open`,
  closed: (title) => `${title} is closed`,
}

function paneOf(title: string, icon: ReactNode, text: string): LeavesPanes[string] {
  return {
    title,
    icon,
    children: (
      <div className="p-card-small">
        <Text as="p" variant="description">
          {text}
        </Text>
      </div>
    ),
  }
}

const PANES: LeavesPanes = {
  layers: paneOf('Layers', <Layers />, 'Title, cover, date'),
  page: paneOf('Page', <ImageIcon />, 'The page you work on'),
  notes: paneOf('Notes', <FileText />, 'Ask about the cover'),
}

export const IN_A_ROW: LeavesLayout = {
  version: 1,
  main: 'page',
  root: {
    type: 'split',
    id: 'window',
    axis: 'columns',
    sizes: [0.25, 0.5, 0.25],
    children: [
      { type: 'leaf', id: 'left', panes: ['layers'], active: 'layers', bar: 'labels' },
      { type: 'leaf', id: 'centre', panes: ['page'], active: 'page', bar: 'labels' },
      { type: 'leaf', id: 'right', panes: ['notes'], active: 'notes', bar: 'labels' },
    ],
  },
}

export const IN_A_CORNER: LeavesLayout = {
  version: 1,
  main: 'page',
  root: {
    type: 'split',
    id: 'window',
    axis: 'columns',
    sizes: [0.45, 0.55],
    children: [
      { type: 'leaf', id: 'left', panes: ['layers'], active: 'layers', bar: 'labels' },
      {
        type: 'split',
        id: 'right',
        axis: 'rows',
        sizes: [0.5, 0.5],
        children: [
          { type: 'leaf', id: 'top', panes: ['page'], active: 'page', bar: 'labels' },
          { type: 'leaf', id: 'foot', panes: ['notes'], active: 'notes', bar: 'labels' },
        ],
      },
    ],
  },
}

// ── Islands ───────────────────────────────────────────────────────────────────

export function Islands({ start, height }: { readonly start: LeavesLayout; readonly height: 'h-44' | 'h-84' }) {
  const [layout, setLayout] = useState(start)
  return (
    <div data-recipe="surface" data-level="raised" data-surface="" data-inset="group" className={`w-full overflow-hidden p-0 ${height}`}>
      <Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} labels={LABELS} />
    </div>
  )
}
