'use client'

import { Button } from '@mattymroz/tessera/button'
import { Slider } from '@mattymroz/tessera/slider'
import { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import Download from 'lucide-react/icons/download'
import Plus from 'lucide-react/icons/plus'
import Search from 'lucide-react/icons/search'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Formula, Label, Ring, Ruler, Term } from '../blueprint'
import { OptionSwitch } from '../option-switch'
import { Scope } from '../paint'
import { DrawingBoard } from '../stage'
import { SwapText } from '../swap-text'
import { useReading } from '../use-reading'
import { Versions } from '../versions'
import { centerOf, closedCurve, cornerOf, shown, type Corner } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const LARGEST = 'scale(clamp(1, tan(atan2(100cqi, 100px)), 5))'
const SIZES = THEME_CONFIG.axes.size
const START = SIZES.indexOf('lg')
const ASIDE = 12
const CIRCLE = 2
const PLACES = { ratio: 'By its share', circle: 'In the circle' } as const
const IN_CIRCLE = { '--ts-shape-control-side-icon': 'calc((var(--ts-size-height) - var(--ts-size-icon)) / 2 - var(--ts-shape-stroke))' }
const TEXTS = {
  ratio: 'The icon gets a share of the room the text gets. A drawn icon has air of its own, so it needs less.',
  circle: 'The icon stands in the middle of the round end, as far from the side as from the top. It is where it would stand alone.',
}

type Place = keyof typeof PLACES

// ── Reading ───────────────────────────────────────────────────────────────────

type End = { readonly button: Corner; readonly icon: Corner; readonly label: Corner }

function readEnd(host: HTMLElement): End | undefined {
  const button = host.querySelector('[data-layer="button"]')
  const icon = host.querySelector('[data-layer="button"] svg')
  const label = host.querySelector('[data-layer="button"] [data-slot="label"]')
  return button && icon && label ? { button: cornerOf(button, host), icon: cornerOf(icon, host), label: cornerOf(label, host) } : undefined
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Distances({ button, icon, label }: End) {
  const center = centerOf(button)
  const middle = { x: icon.x + icon.width / 2, y: icon.y + icon.height / 2 }
  const right = button.x + button.width
  const end = label.x + label.width
  const { zoom } = button
  return (
    <Blueprint>
      <Ring d={closedCurve(center, button.radius, button.power)} hue="outer" />
      <Dot at={center} hue="outer" />
      <Ring d={closedCurve(middle, icon.width / 2, CIRCLE)} hue="inner" />
      <Dot at={middle} hue="inner" />
      <Ruler from={{ x: button.x, y: middle.y }} to={{ x: icon.x, y: middle.y }} hue="gap" />
      <Label at={{ x: (button.x + icon.x) / 2, y: middle.y + ASIDE }} hue="gap">
        {shown((icon.x - button.x) / zoom)}
      </Label>
      <Ruler from={{ x: middle.x, y: button.y }} to={{ x: middle.x, y: icon.y }} hue="gap" />
      <Label at={{ x: middle.x + ASIDE, y: (button.y + icon.y) / 2 }} hue="gap" anchor="start">
        {shown((icon.y - button.y) / zoom)}
      </Label>
      <Ruler from={{ x: end, y: middle.y }} to={{ x: right, y: middle.y }} hue="size" />
      <Label at={{ x: (end + right) / 2, y: middle.y + ASIDE }} hue="size">
        {shown((right - end) / zoom)}
      </Label>
    </Blueprint>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function IconEnd() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(START)
  const [place, setPlace] = useState<Place>('ratio')
  const reading = useReading(board, readEnd)

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <div className="@container absolute inset-0 grid place-items-center">
            <div className="isolate" style={{ transform: LARGEST }}>
              <Scope data-size={SIZES[step]} data-corners="full" values={place === 'circle' ? IN_CIRCLE : undefined}>
                <span data-layer="button" data-recipe="control" data-variant="soft">
                  <span data-slot="icon">
                    <Download />
                  </span>
                  <span data-slot="label">Get</span>
                </span>
              </Scope>
            </div>
          </div>
          {reading && <Distances {...reading} />}
        </DrawingBoard>
      }
    >
      <OptionSwitch label="Place of the icon" options={PLACES} value={place} onValueChange={(value) => setPlace(value === 'circle' ? 'circle' : 'ratio')} />
      <Slider label="Size" min={0} max={SIZES.length - 1} value={step} onValueChange={setStep} format={(value) => SIZES[value] ?? ''} />
      {reading && (
        <Formula name="From the edge to an icon in the circle">
          {`(${shown(reading.button.height / reading.button.zoom)} − `}
          <Term hue="inner">{shown(reading.icon.width / reading.button.zoom)}</Term>
          {') / 2 = '}
          <Term hue="gap">{shown((reading.button.height - reading.icon.width) / 2 / reading.button.zoom)}</Term>
        </Formula>
      )}
      <SwapText texts={TEXTS} shown={place} />
    </Bench>
  )
}

// ── Choice ────────────────────────────────────────────────────────────────────

function Buttons({ place }: { readonly place: Place }) {
  return (
    <Scope data-corners="full" values={place === 'circle' ? IN_CIRCLE : undefined} className="flex w-full flex-wrap items-center justify-center gap-group">
      <Button variant="soft" aria-label="Add a page" icon={<Plus />} />
      <Button variant="soft" icon={<Plus />}>
        Add a page
      </Button>
      <Button variant="soft" iconEnd={<Search />}>
        Find
      </Button>
      <Button variant="solid" icon={<Download />}>
        Export
      </Button>
    </Scope>
  )
}

export function IconChoice() {
  return (
    <Versions
      name="pillar-shape-icon"
      question="Where does an icon stand in a round end?"
      height="small"
      versions={[
        {
          id: 'A',
          title: PLACES.ratio,
          good: 'Icon and text together look centred in the button. The site uses it now.',
          bad: 'The icon stands a little further in than in a button with the icon alone.',
          pick: true,
          sample: <Buttons place="ratio" />,
        },
        {
          id: 'B',
          title: PLACES.circle,
          good: 'The same distance on three sides, and the icon stays put when a text appears beside it.',
          bad: 'The text side looks emptier, so the content leans to the icon.',
          sample: <Buttons place="circle" />,
        },
      ]}
    />
  )
}
