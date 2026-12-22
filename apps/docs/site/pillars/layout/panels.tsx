'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { useRef } from 'react'
import { Area, Blueprint, Label, Line } from '../blueprint'
import { cornerOf, shown, type Corner } from '../shape/corners'
import { Stage } from '../stage'
import { useReading } from '../use-reading'

export type PanelsProps = { readonly least: number; readonly reach: number; readonly magnets: readonly number[] }

const ASIDE = 12

// ── Reading ───────────────────────────────────────────────────────────────────

function readPanels(host: HTMLElement): readonly Corner[] {
  return Array.from(host.querySelectorAll('[data-component="splitter"] > [data-slot="panel"]'), (panel) => cornerOf(panel, host))
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Marks({ panels: [first, second], least, reach, magnets }: PanelsProps & { readonly panels: readonly Corner[] }) {
  if (!first || !second) return null
  const room = first.width + second.width
  const seam = (second.x - first.x - first.width) / 2
  const [top, over, under, bottom] = [first.y - ASIDE, first.y, first.y + first.height, first.y + first.height + ASIDE]
  const at = (width: number) => first.x + width + seam
  const field = (x: number, from: number, to: number) => `M${x - reach} ${from}H${x + reach}V${to}H${x - reach}Z`
  return (
    <Blueprint>
      {magnets.map((share) => {
        const x = at(share * room)
        return (
          <g key={share}>
            <Area d={`${field(x, top, over)}${field(x, under, bottom)}`} hue="gap" />
            <Line from={{ x, y: top }} to={{ x, y: bottom }} hue="gap" />
            <Label at={{ x, y: top - ASIDE }} hue="gap">
              {shown(share * room)}
            </Label>
          </g>
        )
      })}
      {[least, room - least].map((width, index) => (
        <g key={index}>
          <Line from={{ x: at(width), y: top }} to={{ x: at(width), y: bottom }} hue="inner" />
          <Label at={{ x: at(width), y: bottom + ASIDE }} hue="inner">
            {shown(width)}
          </Label>
        </g>
      ))}
    </Blueprint>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function Panels({ least, reach, magnets }: PanelsProps) {
  const host = useRef<HTMLDivElement>(null)
  const panels = useReading(host, readPanels) ?? []
  const widthOf = (index: number) => `${Math.round(panels[index]?.width ?? 0)} px`
  return (
    <div className="flex flex-col gap-card">
      <Stage>
        <div ref={host} className="relative w-full py-8">
          <div className="h-40">
            <Splitter snap={magnets}>
              <SplitterPanel share={2} min={least}>
                <Card>
                  <CardHeader level={3} title="Chapters" description={widthOf(0)} />
                </Card>
              </SplitterPanel>
              <SplitterHandle aria-label="Edge between the panels" />
              <SplitterPanel share={3} min={least}>
                <Card>
                  <CardHeader level={3} title="Winter light" description={widthOf(1)} />
                </Card>
              </SplitterPanel>
            </Splitter>
          </div>
          <Marks panels={panels} least={least} reach={reach} magnets={magnets} />
        </div>
      </Stage>
      <Text as="p">{`Drag the edge. In the green field it is pulled to a quarter, a half or three quarters, from ${reach} px away. At the orange line it stops: past ${least} px a panel gives way a little and springs back.`}</Text>
    </div>
  )
}
