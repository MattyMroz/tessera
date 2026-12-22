'use client'

import { Alert } from '@mattymroz/tessera/alert'
import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Input } from '@mattymroz/tessera/input'
import { Slider } from '@mattymroz/tessera/slider'
import { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import AlignCenter from 'lucide-react/icons/align-center'
import AlignLeft from 'lucide-react/icons/align-left'
import AlignRight from 'lucide-react/icons/align-right'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import Search from 'lucide-react/icons/search'
import Share from 'lucide-react/icons/share'
import { useState } from 'react'
import { ListSample } from '../list-sample'
import { Stage } from '../stage'
import { CORNER_TITLES, CURVE_TITLES } from './titles'

// ── Constants ─────────────────────────────────────────────────────────────────

const { corners: CORNERS, curve: CURVES } = THEME_CONFIG.axes

const STATES = ['Draft', 'Review', 'Live']

const ACTIONS = [
  { name: 'Rename', icon: <Pencil />, trail: 'F2' },
  { name: 'Duplicate', icon: <Copy />, trail: 'Ctrl+D' },
  { name: 'Share', icon: <Share />, trail: 'Ctrl+S' },
]

// ── Scene ─────────────────────────────────────────────────────────────────────

function Scene() {
  return (
    <div className="grid w-full max-w-160 grid-cols-1 items-center gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader level={2} title="Chapter 12" description="24 pages, translated" />
        <Input aria-label="Title" start={<Search />} defaultValue="Winter light" />
        <ToggleGroup aria-label="State of the chapter" defaultValue="Review">
          {STATES.map((state) => (
            <ToggleGroupItem key={state} value={state}>
              {state}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Alert role="note" title="Two pages left">
          The last ones need a check.
        </Alert>
        <CardActions>
          <Button variant="soft">Cancel</Button>
          <Button variant="solid">Publish</Button>
        </CardActions>
      </Card>
      <div className="hidden flex-col items-center gap-card lg:flex">
        <div className="w-52">
          <ListSample label="Actions" rows={ACTIONS} />
        </div>
        <ButtonGroup aria-label="Alignment">
          <Button variant="soft" aria-label="Align left" icon={<AlignLeft />} />
          <Button variant="soft" aria-label="Align center" icon={<AlignCenter />} />
          <Button variant="soft" aria-label="Align right" icon={<AlignRight />} />
        </ButtonGroup>
      </div>
    </div>
  )
}

export function ShapePreview() {
  const [step, setStep] = useState(CORNERS.indexOf('full'))
  const [curve, setCurve] = useState<string>('squircle')
  return (
    <div className="flex flex-col gap-card">
      <Stage height="large">
        <div data-corners={CORNERS[step]} data-curve={curve} className="flex w-full justify-center py-group">
          <Scene />
        </div>
      </Stage>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-card">
        <div className="w-72 max-w-full">
          <Slider label="Corners" min={0} max={CORNERS.length - 1} value={step} onValueChange={setStep} format={(value) => CORNER_TITLES[CORNERS[value] ?? 'full']} />
        </div>
        <ToggleGroup aria-label="Curve" value={curve} onValueChange={setCurve}>
          {CURVES.map((value) => (
            <ToggleGroupItem key={value} value={value}>
              {CURVE_TITLES[value]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  )
}
