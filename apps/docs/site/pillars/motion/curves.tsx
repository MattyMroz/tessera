'use client'

import { Button } from '@mattymroz/tessera/button'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import Play from 'lucide-react/icons/play'
import { useRef } from 'react'
import { Painted, type PillarValue } from '../paint'
import { Stage } from '../stage'
import { EaseGraph } from './ease-graph'
import { playedBy } from './times'

const RUN = 900

const CURVES: readonly { readonly title: string; readonly name: PillarValue; readonly text: string }[] = [
  { title: 'Hover', name: '--ts-motion-ease-hover', text: 'Colors and small steps.' },
  { title: 'Standard', name: '--ts-motion-ease-standard', text: 'Starts at once and lands softly.' },
  { title: 'Out', name: '--ts-motion-ease-out', text: 'Something appears and comes to rest.' },
  { title: 'Emphasized', name: '--ts-motion-ease-emphasized', text: 'A window or a toast.' },
  { title: 'Draw', name: '--ts-motion-ease-draw', text: 'A pen: fast at first, slow at the end.' },
  { title: 'Elastic', name: '--ts-motion-ease-elastic', text: 'Goes too far and comes back. Only for tiny things.' },
]

const SWING = 'Only a place or a size may swing past its target. A color and a fade never do, because past the end there is nothing to show.'

export function Curves() {
  const host = useRef<HTMLUListElement>(null)

  const play = () => {
    for (const card of host.current?.children ?? []) {
      const [runner, probe] = [card.querySelector('[data-runner]'), card.querySelector('[data-probe]')]
      if (!runner || !probe) continue
      for (const animation of runner.getAnimations()) animation.cancel()
      runner.animate({ translate: ['0 0', '100% 0'] }, { duration: RUN, easing: playedBy(probe).ease, fill: 'both' })
    }
  }

  return (
    <div className="flex flex-col items-start gap-card">
      <ul ref={host} className="grid w-full grid-cols-2 gap-card sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
        {CURVES.map(({ title, name, text }) => (
          <li key={title} className="flex min-w-0 flex-col gap-group">
            <Stage height="small">
              <div className="flex w-full flex-col items-center gap-card">
                <EaseGraph name={name} />
                <span className="relative block h-3 w-24">
                  <span data-runner="" className="absolute inset-0 block">
                    <Painted className="absolute inset-y-0 -left-1.5 block size-3" paint={{ background: '--ts-color-label', borderRadius: '--ts-shape-track' }} />
                  </span>
                </span>
              </div>
            </Stage>
            <Heading level={3}>{title}</Heading>
            <Text as="p" variant="description">
              {text}
            </Text>
          </li>
        ))}
      </ul>
      <Text as="p">{SWING}</Text>
      <Button variant="soft" icon={<Play />} onClick={play}>
        Play all
      </Button>
    </div>
  )
}
