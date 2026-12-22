'use client'

import { Slider } from '@mattymroz/tessera/slider'
import Check from 'lucide-react/icons/check'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Formula, Label, Line, Outline, Ring, Term } from '../blueprint'
import { Painted, Scope, type PillarOverrides } from '../paint'
import { DrawingBoard } from '../stage'
import { Steps } from '../steps'
import { useReading } from '../use-reading'
import { closedCurve, cornerOf, pixelsOf, shown, type Point } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 6
const SIGN = { min: 10, max: 28, start: 16 }
const GAP = { min: 0, max: 8, start: 4 }
const CIRCLE = 2

const STEPS = [
  { title: 'Sign', text: 'A card, and a round sign that wants to live in its corner.' },
  { title: 'Circle', text: 'Draw a circle around the sign. It is half of the sign plus the gap.' },
  { title: 'Ears', text: 'Add two small circles. Each one touches the edge of the card and the big circle.' },
  { title: 'Cut', text: 'Walk along the edge, one small circle, the big one and the other small one. Take away what is outside.' },
  { title: 'Line', text: 'A line can follow the same path. All of it comes from two numbers, the sign and the gap.' },
] as const

const [EARS, CUT, LINE] = [2, 3, 4]

// ── Reading ───────────────────────────────────────────────────────────────────

type Cut = { readonly at: Point; readonly width: number; readonly height: number; readonly cut: number; readonly ear: number; readonly inset: number; readonly sign: number }

function readCut(host: HTMLElement): Cut | undefined {
  const plate = host.querySelector('[data-layer="plate"]')
  const probes = ['cut', 'ear', 'inset', 'sign'].map((name) => host.querySelector(`[data-probe="${name}"]`))
  if (!plate) return undefined
  const { x, y, width, height } = cornerOf(plate, host)
  const [cut = 0, ear = 0, inset = 0, sign = 0] = probes.map((probe) => (probe ? pixelsOf(probe, 'width') * ZOOM : 0))
  return { at: { x, y }, width, height, cut, ear, inset, sign }
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function circlesOf({ at, cut, ear, inset, sign }: Cut) {
  const middle = inset + sign / 2
  const reach = middle + cut
  return {
    center: { x: at.x + middle, y: at.y + middle },
    ears: [
      { x: at.x + ear, y: at.y + reach },
      { x: at.x + reach, y: at.y + ear },
    ],
    touches: [
      { x: at.x + middle / 2, y: at.y + middle * 1.5 },
      { x: at.x + middle * 1.5, y: at.y + middle / 2 },
    ],
  } as const
}

function outlineOf(reading: Cut): string {
  const { at, width, height, cut, ear } = reading
  const { ears, touches } = circlesOf(reading)
  return [
    `M${at.x} ${at.y + height}V${ears[0].y}`,
    `A${ear} ${ear} 0 0 1 ${touches[0].x} ${touches[0].y}`,
    `A${cut} ${cut} 0 0 0 ${touches[1].x} ${touches[1].y}`,
    `A${ear} ${ear} 0 0 1 ${ears[1].x} ${at.y}`,
    `H${at.x + width}`,
  ].join('')
}

function Circles({ reading, step }: { readonly reading: Cut; readonly step: number }) {
  const { center, ears, touches } = circlesOf(reading)
  return (
    <Blueprint>
      {step >= 1 && step < LINE && (
        <>
          <Ring d={closedCurve(center, reading.cut, CIRCLE)} hue="inner" />
          <Line from={center} to={{ x: center.x + reading.cut, y: center.y }} hue="inner" />
          <Label at={{ x: center.x + reading.cut + 8, y: center.y }} hue="inner" anchor="start">
            {shown(reading.cut / ZOOM)}
          </Label>
        </>
      )}
      {step >= EARS && step < LINE && (
        <>
          {ears.map((ear) => (
            <Ring key={ear.x} d={closedCurve(ear, reading.ear, CIRCLE)} hue="outer" />
          ))}
          {touches.map((touch) => (
            <Dot key={touch.x} at={touch} hue="ink" />
          ))}
          <Label at={{ x: ears[1].x + reading.ear + 8, y: ears[1].y }} hue="outer" anchor="start">
            {shown(reading.ear / ZOOM)}
          </Label>
        </>
      )}
      {step === LINE && <Outline d={outlineOf(reading)} />}
    </Blueprint>
  )
}

function Sign() {
  return (
    <Painted
      className="flex items-center justify-center p-[18%]"
      paint={{ width: '--ts-size-box', height: '--ts-size-box', background: '--ts-color-label', color: '--ts-color-inverse-label', borderRadius: '--ts-shape-inner' }}
    >
      <Check width="100%" height="100%" strokeWidth={3} />
    </Painted>
  )
}

function CutPlate({ values, masked }: { readonly values: PillarOverrides; readonly masked: boolean }) {
  return (
    <>
      <Scope className="absolute inset-0" paint={{ filter: '--ts-depth-raised-drop' }}>
        <Scope data-layer="plate" data-cut="start" values={values} className="size-full" paint={{ background: '--ts-depth-raised-bg', ...(masked ? { mask: '--ts-shape-cut-mask' } : {}) }} />
      </Scope>
      <Scope data-cut="start" values={values} className="absolute" paint={{ top: '--ts-shape-cut-inset', left: '--ts-shape-cut-inset' }}>
        <Sign />
        <Painted hidden data-probe="cut" paint={{ width: '--ts-shape-cut' }} />
        <Painted hidden data-probe="ear" paint={{ width: '--ts-shape-cut-ear' }} />
        <Painted hidden data-probe="inset" paint={{ width: '--ts-shape-cut-inset' }} />
        <Painted hidden data-probe="sign" paint={{ width: '--ts-size-box' }} />
      </Scope>
    </>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function CutCorner() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(EARS)
  const [sign, setSign] = useState(SIGN.start)
  const [gap, setGap] = useState(GAP.start)
  const reading = useReading(board, readCut)
  const values: PillarOverrides = { '--ts-size-box': `${sign}px`, '--ts-size-wrap': `${gap}px` }
  const [cut, ear, inset] = reading ? [reading.cut, reading.ear, reading.inset].map((pixels) => shown(pixels / ZOOM)) : []

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope zoom={ZOOM} className="absolute top-2 left-2 h-25 w-50">
            <CutPlate values={values} masked={step >= CUT} />
          </Scope>
          {reading && <Circles reading={reading} step={step} />}
        </DrawingBoard>
      }
    >
      <Steps label="Steps of the cut" steps={STEPS} step={step} onStepChange={setStep} />
      <Slider label="Sign" min={SIGN.min} max={SIGN.max} value={sign} onValueChange={setSign} format={(value) => `${value} px`} />
      <Slider label="Gap" min={GAP.min} max={GAP.max} value={gap} onValueChange={setGap} format={(value) => `${value} px`} />
      {reading && (
        <div className="flex flex-col gap-group">
          <Formula name="Big circle: half of the sign and the gap">
            {`${sign} / 2 + ${gap} = `}
            <Term hue="inner">{cut}</Term>
          </Formula>
          <Formula name="Small circles">
            {'(√2 − 1) × '}
            <Term hue="inner">{cut}</Term>
            {' = '}
            <Term hue="outer">{ear}</Term>
          </Formula>
          <Formula name="The sign stands from the edges">
            {'√2 × '}
            <Term hue="inner">{cut}</Term>
            {` − ${sign} / 2 = ${inset}`}
          </Formula>
        </div>
      )}
    </Bench>
  )
}
