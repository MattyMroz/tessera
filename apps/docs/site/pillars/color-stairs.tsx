'use client'

import { Text } from '@mattymroz/tessera/text'
import { oklchOfLinear } from '@mattymroz/tessera/theme/color-math'
import { PLANES } from '@mattymroz/tessera/theme/color-spec'
import { useRef } from 'react'
import { paintsIn, useColorReading } from './color-measure'
import { ColorScope, type Mode } from './color-scope'
import { Scope } from './paint'

// ── Constants ─────────────────────────────────────────────────────────────────

const STEPS = [
  { plane: 'track', title: 'Track' },
  { plane: 'page', title: 'Page' },
  { plane: 'island', title: 'Island' },
  { plane: 'card', title: 'Card' },
  { plane: 'window', title: 'Window' },
] as const

const MODES = [
  { mode: 'light', title: 'Light', text: 'Almost flat. There is no room above white, so a shadow lifts a window over a card.' },
  { mode: 'dark', title: 'Dark', text: 'A shadow is hard to see on black, so every plane is one step lighter than the one below it.' },
] as const

const FOOT = 36
const PIXELS_PER_LIGHTNESS = 520

// ── Reading ───────────────────────────────────────────────────────────────────

function readLightness(host: HTMLElement): readonly number[] {
  return paintsIn(host, STEPS.map(({ plane }) => [PLANES[plane]])).map((paint) => oklchOfLinear(paint)[0])
}

// ── Stairs ────────────────────────────────────────────────────────────────────

function Stairs({ mode, title, text }: { readonly mode: Mode; readonly title: string; readonly text: string }) {
  const host = useRef<HTMLDivElement>(null)
  const lightness = useColorReading(host, readLightness)
  const lowest = Math.min(...(lightness ?? [0]))

  return (
    <figure className="flex min-w-0 flex-col gap-3">
      <Scope className="overflow-clip" paint={{ borderRadius: '--ts-space-card', boxShadow: '--ts-depth-base-shadow' }}>
        <ColorScope ref={host} mode={mode} data-recipe="surface" data-variant="page">
          <div className="grid h-56 grid-cols-5 items-end gap-2 px-4 pt-4">
            {STEPS.map(({ plane, title: step }, index) => {
              const own = lightness?.[index]
              return (
                <div key={plane} className="flex min-w-0 flex-col gap-2">
                  <div className="flex flex-col items-center">
                    <Text variant="description">{step}</Text>
                    <span data-recipe="text" data-variant="label">
                      {own === undefined ? '…' : `${(own * 100).toFixed(1)}%`}
                    </span>
                  </div>
                  <div
                    style={{
                      height: FOOT + (own === undefined ? 0 : (own - lowest) * PIXELS_PER_LIGHTNESS),
                      background: PLANES[plane],
                      boxShadow: '0 0 0 var(--ts-shape-stroke) var(--ts-color-separator)',
                      borderRadius: 'var(--ts-space-group) var(--ts-space-group) 0 0',
                    }}
                  />
                </div>
              )
            })}
          </div>
        </ColorScope>
      </Scope>
      <figcaption className="flex flex-col gap-1">
        <Text variant="label">{title}</Text>
        <Text as="p" variant="description">
          {text}
        </Text>
      </figcaption>
    </figure>
  )
}

export function ColorStairs() {
  return (
    <div className="@container">
      <div className="grid gap-6 @2xl:grid-cols-2">
        {MODES.map((stairs) => (
          <Stairs key={stairs.mode} {...stairs} />
        ))}
      </div>
    </div>
  )
}
