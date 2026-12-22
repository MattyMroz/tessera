'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import Download from 'lucide-react/icons/download'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Formula, Label, Line, Ruler, Term } from '../blueprint'
import { shown } from '../shape/corners'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { anatomyOf, fits, SIZE_TITLES, SIZES, type Anatomy } from './sizes'

// ── Constants ─────────────────────────────────────────────────────────────────

const START = SIZES.indexOf('lg')
const ASIDE = 14
const FAR = 26
const LARGEST = 'scale(clamp(1, tan(atan2(100cqi, 118px)), 5))'

// ── Drawing ───────────────────────────────────────────────────────────────────

function readButton(host: HTMLElement): Anatomy | undefined {
  const button = host.querySelector('[data-layer="button"]')
  return button ? anatomyOf(button, host) : undefined
}

function Rulers({ button, icon, label, pad }: Anatomy) {
  const { zoom } = button
  const [right, bottom] = [button.x + button.width, button.y + button.height]
  const [caps, line] = [label.y + pad * zoom, label.y + label.height - pad * zoom]
  const middle = label.x + label.width / 2
  const under = bottom + FAR
  return (
    <Blueprint>
      <Ruler from={{ x: button.x - FAR / 2, y: button.y }} to={{ x: button.x - FAR / 2, y: bottom }} hue="outer" />
      <Label at={{ x: button.x - FAR / 2, y: button.y - ASIDE }} hue="outer">
        {shown(button.height / zoom)}
      </Label>
      <Ruler from={{ x: icon.x, y: under }} to={{ x: icon.x + icon.width, y: under }} hue="inner" />
      <Label at={{ x: icon.x + icon.width / 2, y: under + ASIDE }} hue="inner">
        {shown(icon.width / zoom)}
      </Label>
      <Ruler from={{ x: icon.x + icon.width, y: under }} to={{ x: label.x, y: under }} hue="gap" />
      <Label at={{ x: (icon.x + icon.width + label.x) / 2, y: under + ASIDE }} hue="gap">
        {shown((label.x - icon.x - icon.width) / zoom)}
      </Label>
      {[caps, line].map((y) => (
        <Line key={y} from={{ x: label.x - ASIDE / 2, y }} to={{ x: right + ASIDE / 2, y }} hue="size" />
      ))}
      <Ruler from={{ x: middle, y: button.y }} to={{ x: middle, y: caps }} hue="size" />
      <Ruler from={{ x: middle, y: line }} to={{ x: middle, y: bottom }} hue="size" />
      <Label at={{ x: middle + ASIDE / 2, y: (button.y + caps) / 2 }} hue="size" anchor="start">
        {shown((caps - button.y) / zoom)}
      </Label>
      <Label at={{ x: middle + ASIDE / 2, y: (line + bottom) / 2 }} hue="size" anchor="start">
        {shown((bottom - line) / zoom)}
      </Label>
    </Blueprint>
  )
}

function Sums({ button, icon, label, text, line, pad }: Anatomy) {
  const { zoom } = button
  const [height, drawn, gap] = [button.height / zoom, icon.width / zoom, (label.x - icon.x - icon.width) / zoom]
  const caps = label.height / zoom - pad * 2
  return (
    <div className="flex flex-col gap-group">
      <Formula name="Height">
        <Term hue="outer">{shown(height)}</Term>
      </Formula>
      <Formula name="Text, icon and its line">
        {`${shown(text)}, `}
        <Term hue="inner">{shown(drawn)}</Term>
        {`, ${shown(line)}`}
      </Formula>
      <Formula name="Gap: a quarter of the height, less 2">
        {fits(height / 4 - 2, gap) && (
          <>
            <Term hue="outer">{shown(height)}</Term>
            {' / 4 − 2 = '}
          </>
        )}
        <Term hue="gap">{shown(gap)}</Term>
      </Formula>
      <Formula name="Above and below the capitals">
        {'('}
        <Term hue="outer">{shown(height)}</Term>
        {` − ${shown(caps)}) / 2 = `}
        <Term hue="size">{shown((height - caps) / 2)}</Term>
      </Formula>
    </div>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function ButtonAnatomy() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(START)
  const reading = useReading(board, readButton)
  const size = SIZES[step] ?? 'lg'
  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <div className="@container absolute inset-0 grid place-items-center">
            <div className="isolate" style={{ transform: LARGEST }}>
              <span data-layer="button" data-size={size} data-recipe="control" data-variant="soft">
                <span data-slot="icon">
                  <Download />
                </span>
                <span data-slot="label">HTML</span>
              </span>
            </div>
          </div>
          {reading && <Rulers {...reading} />}
        </DrawingBoard>
      }
    >
      <Slider label="Size" min={0} max={SIZES.length - 1} value={step} onValueChange={setStep} format={(value) => SIZE_TITLES[SIZES[value] ?? 'lg']} />
      {reading && <Sums {...reading} />}
      <Text as="p">Capitals stand in the middle, not the line of text, so a label never looks too high or too low.</Text>
    </Bench>
  )
}
