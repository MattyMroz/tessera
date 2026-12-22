'use client'

import { Button } from '@mattymroz/tessera/button'
import { Text } from '@mattymroz/tessera/text'
import Play from 'lucide-react/icons/play'
import { useRef, useState } from 'react'
import { OptionSwitch } from '../option-switch'
import { Painted } from '../paint'
import { Stage } from '../stage'
import { useReading } from '../use-reading'
import { MOVES, playedBy, type Played } from './times'

// ── Constants ─────────────────────────────────────────────────────────────────

const SPEEDS = { '1': 'Real', '5': '5× slower', '10': '10× slower' }

// ── Reading ───────────────────────────────────────────────────────────────────

function readMoves(host: HTMLElement): readonly Played[] {
  return Array.from(host.querySelectorAll('[data-probe]'), playedBy)
}

function run(host: HTMLElement, moves: readonly Played[], slower: number): void {
  for (const [index, runner] of host.querySelectorAll('[data-runner]').entries()) {
    const move = moves[index]
    for (const animation of runner.getAnimations()) animation.cancel()
    if (move && move.time > 0) runner.animate({ translate: ['0 0', '100% 0'] }, { duration: move.time * slower, easing: move.ease, fill: 'both' })
  }
}

// ── Timeline ──────────────────────────────────────────────────────────────────

export function Timeline() {
  const host = useRef<HTMLUListElement>(null)
  const [slower, setSlower] = useState('5')
  const moves = useReading(host, readMoves) ?? []
  const longest = Math.max(1, ...moves.map(({ time }) => time))
  const play = (speed: string) => host.current && run(host.current, moves, Number(speed))
  return (
    <div className="flex flex-col gap-card">
      <Stage>
        <ul ref={host} className="flex w-full flex-col gap-card py-group">
          {MOVES.map(({ title, time, ease, text }, index) => (
            <li key={title} className="grid grid-cols-[4.5rem_minmax(0,1fr)_3.5rem] items-center gap-x-card sm:grid-cols-[4.5rem_minmax(0,1fr)_3.5rem_12rem]">
              <Text variant="label">{title}</Text>
              <span className="relative block h-4">
                <Painted
                  className="absolute inset-y-0 left-0 block"
                  values={{ '--_share': `${((moves[index]?.time ?? 0) / longest) * 100}%` }}
                  paint={{ width: '--_share', background: '--ts-color-quaternary-label', borderRadius: '--ts-shape-track' }}
                >
                  <span data-runner="" className="absolute inset-0 block">
                    <Painted className="absolute inset-y-0 -left-2 block size-4" paint={{ background: '--ts-color-label', borderRadius: '--ts-shape-track' }} />
                  </span>
                </Painted>
                <Painted hidden data-probe="" paint={{ transitionDuration: time, transitionTimingFunction: ease }} />
              </span>
              <span data-recipe="code">{`${Math.round(moves[index]?.time ?? 0)} ms`}</span>
              <span className="hidden sm:block">
                <Text variant="description">{text}</Text>
              </span>
            </li>
          ))}
        </ul>
      </Stage>
      <div className="flex flex-wrap items-end gap-card">
        <Button variant="solid" icon={<Play />} onClick={() => play(slower)}>
          Play
        </Button>
        <OptionSwitch
          label="Speed"
          options={SPEEDS}
          value={slower}
          onValueChange={(speed) => {
            setSlower(speed)
            play(speed)
          }}
        />
      </div>
    </div>
  )
}
