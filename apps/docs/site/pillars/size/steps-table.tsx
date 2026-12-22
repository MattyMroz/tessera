'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import Download from 'lucide-react/icons/download'
import { useRef } from 'react'
import { Painted } from '../paint'
import { pixelsOf, shown } from '../shape/corners'
import { useReading } from '../use-reading'
import { anatomyOf, SIZE_TITLES, SIZES } from './sizes'

// ── Constants ─────────────────────────────────────────────────────────────────

const COLUMNS = ['Height', 'Text', 'Icon', 'Line', 'Gap', 'Around', 'Switch'] as const
const LINE = 'flex min-h-9 items-center'

// ── Reading ───────────────────────────────────────────────────────────────────

function readRow(row: Element): readonly number[] {
  const button = row.querySelector('[data-layer="button"]')
  const probe = row.querySelector('[data-probe]')
  const anatomy = button ? anatomyOf(button, row) : undefined
  if (!anatomy || !probe) return []
  const { icon, label, text, line } = anatomy
  return [anatomy.button.height, text, icon.width, line, label.x - icon.x - icon.width, pixelsOf(probe, 'width'), pixelsOf(probe, 'height')]
}

function readRows(host: HTMLElement): readonly (readonly number[])[] {
  return Array.from(host.querySelectorAll('[data-step]'), readRow)
}

// ── Table ─────────────────────────────────────────────────────────────────────

export function StepsTable() {
  const host = useRef<HTMLDivElement>(null)
  const rows = useReading(host, readRows)
  return (
    <div ref={host} className="grid grid-cols-1">
      <Table aria-label="Five sizes, in px">
        <TableHead>
          <TableRow>
            <TableHeader>Size</TableHeader>
            <TableHeader>Button</TableHeader>
            {COLUMNS.map((column) => (
              <TableHeader key={column} numeric>
                {column}
              </TableHeader>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {SIZES.map((size, index) => (
            <TableRow key={size} data-step={size}>
              <TableCell>
                <span className={LINE}>{SIZE_TITLES[size]}</span>
              </TableCell>
              <TableCell>
                <span data-size={size} className={LINE}>
                  <span data-layer="button" data-recipe="control" data-variant="soft">
                    <span data-slot="icon">
                      <Download />
                    </span>
                    <span data-slot="label">Export</span>
                  </span>
                  <Painted hidden data-probe="" paint={{ width: '--ts-size-wrap', height: '--ts-size-track-block' }} />
                </span>
              </TableCell>
              {COLUMNS.map((column, place) => (
                <TableCell key={column} numeric>
                  <span className={`${LINE} justify-end`}>{shown(rows?.[index]?.[place] ?? 0)}</span>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
