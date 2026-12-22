'use client'

import { useRef } from 'react'
import { Painted, type PillarValue } from '../paint'
import { useReading } from '../use-reading'
import { playedBy, samplesOf } from './times'

const GRAPH = { width: 72, height: 48, top: 14, bottom: 4 }

function readCurve(host: HTMLElement): string {
  const probe = host.querySelector('[data-probe]')
  const samples = probe ? samplesOf(playedBy(probe).ease) : []
  const tall = GRAPH.height - GRAPH.top - GRAPH.bottom
  return samples.map((progress, index) => `${((index / (samples.length - 1)) * GRAPH.width).toFixed(1)},${(GRAPH.height - GRAPH.bottom - progress * tall).toFixed(1)}`).join(' ')
}

export function EaseGraph({ name }: { readonly name: PillarValue }) {
  const host = useRef<HTMLSpanElement>(null)
  const points = useReading(host, readCurve)
  const target = GRAPH.top
  return (
    <span ref={host} className="block">
      <Painted hidden data-probe="" data-value={name} data-read="transition-timing-function" paint={{ transitionTimingFunction: name }} />
      <svg aria-hidden="true" viewBox={`0 0 ${GRAPH.width} ${GRAPH.height}`} width={GRAPH.width} height={GRAPH.height} fill="none">
        <line x1={0} x2={GRAPH.width} y1={target} y2={target} stroke="var(--ts-color-separator)" />
        <polyline points={points ?? ''} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
