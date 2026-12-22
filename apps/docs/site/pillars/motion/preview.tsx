'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import Play from 'lucide-react/icons/play'
import Share from 'lucide-react/icons/share'
import { useRef, useState, type ReactNode } from 'react'
import { ListSample } from '../list-sample'
import { Stage } from '../stage'
import { useReading } from '../use-reading'
import { timeOf } from './times'

// ── Constants ─────────────────────────────────────────────────────────────────

const RANGES = ['Day', 'Week', 'Month']
const ACTIONS = [
  { name: 'Rename', icon: <Pencil /> },
  { name: 'Duplicate', icon: <Copy /> },
  { name: 'Share', icon: <Share /> },
]
const PRESS = { from: 0, to: 220 }
const CHOICE = 400
const ROWS = [900, 1300, 1700]
const LEAVE = 2300
const CHECK = 2300

// ── Playing ───────────────────────────────────────────────────────────────────

function pointAt(target: Element | null | undefined, type: string): void {
  target?.dispatchEvent(new PointerEvent(type, { bubbles: type !== 'pointerleave' }))
}

function playIn(host: HTMLElement, choose: () => void, check: () => void): void {
  const button = host.querySelector('[data-part="press"] button')
  const list = host.querySelector('[data-part="follow"] [role="group"]')
  const rows = host.querySelectorAll('[data-part="follow"] [data-recipe="row"]')
  setTimeout(() => button?.setAttribute('data-pressing', ''), PRESS.from)
  setTimeout(() => button?.removeAttribute('data-pressing'), PRESS.to)
  setTimeout(choose, CHOICE)
  for (const [index, at] of ROWS.entries()) setTimeout(() => pointAt(rows[index], 'pointermove'), at)
  setTimeout(() => pointAt(list, 'pointerleave'), LEAVE)
  setTimeout(check, CHECK)
}

// ── Scene ─────────────────────────────────────────────────────────────────────

function readTimes(host: HTMLElement) {
  const shown = (name: string) => `${timeOf(host, name)} ms`
  return {
    press: `${shown('--ts-motion-duration-press-in')} down, ${shown('--ts-motion-duration-press-out')} back`,
    slide: `front edge ${shown('--ts-motion-duration-lead')}, back edge ${shown('--ts-motion-duration-trail')}`,
    follow: `${shown('--ts-motion-duration-follow-climb')} from row to row`,
    draw: `${shown('--ts-motion-duration-draw-in')} for the check`,
  }
}

function Part({ name, title, time, children }: { readonly name: string; readonly title: string; readonly time: string | undefined; readonly children: ReactNode }) {
  return (
    <div data-part={name} className="flex flex-col items-center gap-card">
      <div className="flex min-h-28 w-full items-center justify-center">{children}</div>
      <span className="flex flex-col items-center">
        <Text variant="label">{title}</Text>
        <Text variant="description">{time ?? ''}</Text>
      </span>
    </div>
  )
}

export function MotionPreview() {
  const host = useRef<HTMLDivElement>(null)
  const [range, setRange] = useState('Day')
  const [done, setDone] = useState(false)
  const times = useReading(host, readTimes)
  const play = () => host.current && playIn(host.current, () => setRange((now) => (now === 'Month' ? 'Day' : 'Month')), () => setDone((now) => !now))
  return (
    <div className="flex flex-col gap-card">
      <Stage height="large">
        <div ref={host} className="grid w-full grid-cols-1 gap-8 py-group sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          <Part name="press" title="Press" time={times?.press}>
            <Button variant="solid" size="xl">
              Press me
            </Button>
          </Part>
          <Part name="slide" title="Slide" time={times?.slide}>
            <ToggleGroup aria-label="Range" value={range} onValueChange={setRange}>
              {RANGES.map((name) => (
                <ToggleGroupItem key={name} value={name}>
                  {name}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Part>
          <Part name="follow" title="Follow" time={times?.follow}>
            <div className="w-44">
              <ListSample label="Actions" rows={ACTIONS} />
            </div>
          </Part>
          <Part name="draw" title="Draw" time={times?.draw}>
            <div className="flex items-center gap-8">
              <Checkbox size="xl" checked={done} onCheckedChange={setDone}>
                Done
              </Checkbox>
              <Switch size="xl" checked={done} onCheckedChange={setDone}>
                Live
              </Switch>
            </div>
          </Part>
        </div>
      </Stage>
      <div>
        <Button variant="solid" icon={<Play />} onClick={play}>
          Play all
        </Button>
      </div>
    </div>
  )
}
