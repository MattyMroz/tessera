'use client'

import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Slider } from '@mattymroz/tessera/slider'
import { useRef, useState } from 'react'
import { Blueprint, Formula, Label, Ruler, Term } from '../blueprint'
import { Scope } from '../paint'
import { pixelsOf, shown } from '../shape/corners'
import { Stage } from '../stage'
import { useReading } from '../use-reading'

// ── Constants ─────────────────────────────────────────────────────────────────

const SHARE = { min: 25, max: 100, start: 80 }
const LEAST = { min: 100, max: 260 }
const ASIDE = 12
const TILES = ['Library', 'Notes', 'Voices', 'Archive', 'Photos', 'Drafts']

// ── Reading ───────────────────────────────────────────────────────────────────

type Tile = { readonly x: number; readonly y: number; readonly width: number; readonly height: number }

type Grid = { readonly width: number; readonly columns: number; readonly gap: number; readonly least: number; readonly most: number; readonly tiles: readonly Tile[] }

function readGrid(host: HTMLElement): Grid | undefined {
  const grid = host.querySelector<HTMLElement>('[data-recipe="bento"]')
  if (!grid) return undefined
  const [origin, frame] = [host.getBoundingClientRect(), grid.getBoundingClientRect()]
  const tracks = getComputedStyle(grid)
    .gridTemplateColumns.split(' ')
    .map(Number.parseFloat)
    .filter((width) => width > 0)
  return {
    width: frame.width,
    columns: tracks.length,
    gap: pixelsOf(grid, 'column-gap'),
    least: pixelsOf(grid, '--_ts-layout-tile'),
    most: pixelsOf(grid, '--_ts-layout-most'),
    tiles: tracks.slice(0, 2).map((width, index) => ({
      x: frame.left - origin.left + index * (width + pixelsOf(grid, 'column-gap')),
      y: frame.top - origin.top,
      width,
      height: Number.parseFloat(getComputedStyle(grid).gridTemplateRows),
    })),
  }
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Rulers({ width, columns, tiles: [first, second] }: Grid) {
  if (!first) return null
  const over = first.y - ASIDE
  const under = first.y + first.height / 2
  return (
    <Blueprint>
      <Ruler from={{ x: first.x, y: over }} to={{ x: first.x + width, y: over }} hue="outer" />
      <Label at={{ x: first.x + width / 2, y: over - ASIDE }} hue="outer">
        {shown(width)}
      </Label>
      <Ruler from={{ x: first.x, y: under }} to={{ x: first.x + first.width, y: under }} hue="inner" />
      <Label at={{ x: first.x + first.width / 2, y: under - ASIDE }} hue="inner">
        {shown(first.width)}
      </Label>
      {second && columns > 1 && (
        <>
          <Ruler from={{ x: first.x + first.width, y: under }} to={{ x: second.x, y: under }} hue="gap" />
          <Label at={{ x: (first.x + first.width + second.x) / 2, y: under + ASIDE }} hue="gap">
            {shown(second.x - first.x - first.width)}
          </Label>
        </>
      )}
    </Blueprint>
  )
}

function Sums({ width, columns, gap, least, most, tiles: [first] }: Grid) {
  const fit = (width + gap) / (least + gap)
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-group">
      <Formula name={`How many fit, never more than ${most}`}>
        {'('}
        <Term hue="outer">{shown(width)}</Term>
        {' + '}
        <Term hue="gap">{shown(gap)}</Term>
        {`) / (${shown(least)} + `}
        <Term hue="gap">{shown(gap)}</Term>
        {`) = ${shown(fit)}, so ${columns}`}
      </Formula>
      <Formula name="What is left is shared">
        {'('}
        <Term hue="outer">{shown(width)}</Term>
        {` − ${columns - 1} × `}
        <Term hue="gap">{shown(gap)}</Term>
        {`) / ${columns} = `}
        <Term hue="inner">{shown(first?.width ?? 0)}</Term>
      </Formula>
    </div>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function Columns() {
  const host = useRef<HTMLDivElement>(null)
  const [share, setShare] = useState(SHARE.start)
  const [least, setLeast] = useState<number>()
  const reading = useReading(host, readGrid)
  return (
    <div className="flex flex-col gap-card">
      <Stage height="large">
        <div ref={host} className="relative flex min-h-96 w-full justify-center pt-10">
          <Scope
            data-columns="4"
            values={{ '--_wide': `${share}%`, ...(least !== undefined && { '--_ts-layout-tile': `${least}px` }) }}
            paint={{ width: '--_wide' }}
            className="min-w-0"
          >
            <Bento>
              {TILES.map((name) => (
                <BentoItem key={name}>
                  <Card>
                    <CardHeader level={3} title={name} />
                  </Card>
                </BentoItem>
              ))}
            </Bento>
          </Scope>
          {reading && <Rulers {...reading} />}
        </div>
      </Stage>
      <div className="grid grid-cols-1 gap-card sm:grid-cols-2 sm:gap-8">
        <Slider
          label="Room"
          min={SHARE.min}
          max={SHARE.max}
          value={share}
          onValueChange={setShare}
          format={(value) => `${Math.round(((reading?.width ?? 0) * value) / share)} px`}
        />
        <Slider
          label="Least tile"
          min={LEAST.min}
          max={LEAST.max}
          step={4}
          value={least ?? reading?.least ?? LEAST.min}
          onValueChange={setLeast}
          format={(value) => `${value} px`}
        />
      </div>
      {reading && <Sums {...reading} />}
    </div>
  )
}
