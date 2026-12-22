'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Progress } from '@mattymroz/tessera/progress'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { contrast, luminance, oklchOfLinear, type Linear } from '@mattymroz/tessera/theme/color-math'
import { LEAST } from '@mattymroz/tessera/theme/color-spec'
import { THEME_CONFIG, type AccentColor, type Choices } from '@mattymroz/tessera/theme/theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useRef, useState } from 'react'
import { paintsIn, shownRatio, useBothModes, useColorReading } from './color-measure'
import { FIRST_OWN, isNamedAccent, OwnDot } from './color-own'
import { ColorScope, usePageMode, type Mode } from './color-scope'
import { Scope } from './paint'

// ── Constants ─────────────────────────────────────────────────────────────────

const { accentInput, customAccent } = THEME_CONFIG

const HALF_BRIGHT = 0.5
const GRAY = 0.05
const SAME_HUE = 15
const NOTHING: Linear = [0, 0, 0]
const STATUSES = [
  { name: 'success', meaning: '“done”' },
  { name: 'warning', meaning: '“look here”' },
  { name: 'danger', meaning: '“failed”' },
  { name: 'info', meaning: '“good to know”' },
] as const
const MEANINGS = new Intl.ListFormat('en', { type: 'conjunction' })
const NAMES = Object.keys(ACCENT_COLORS).filter(isNamedAccent)
const MODES = [
  { mode: 'light', title: 'Light', page: 'light page' },
  { mode: 'dark', title: 'Dark', page: 'dark page' },
] as const

function titleOf(accent: string): string {
  return accent.charAt(0).toUpperCase() + accent.slice(1)
}

// ── Reading ───────────────────────────────────────────────────────────────────

type AccentReading = { readonly label: number; readonly white: boolean; readonly page: number; readonly meaning: string | undefined }

function hueApart(one: Linear, other: Linear): number {
  const [[, oneChroma, oneHue], [, otherChroma, otherHue]] = [oklchOfLinear(one), oklchOfLinear(other)]
  if (Math.min(oneChroma, otherChroma) < GRAY) return Infinity
  return Math.abs(((oneHue - otherHue + 540) % 360) - 180)
}

function readAccent(host: HTMLElement): AccentReading {
  const [tint = NOTHING, label = NOTHING, page = NOTHING, ...statuses] = paintsIn(
    host,
    ['tint', 'on-tint', 'background', ...STATUSES.map(({ name }) => name)].map((name) => [`var(--ts-color-${name})`]),
  )
  const twin = STATUSES.find((_, index) => hueApart(tint, statuses[index] ?? NOTHING) < SAME_HUE)
  return { label: contrast(label, tint), white: luminance(label) > HALF_BRIGHT, page: contrast(tint, page), meaning: twin?.meaning }
}

// ── Tiles ─────────────────────────────────────────────────────────────────────

type TileProps = { readonly accent: Choices['accent']; readonly title: string; readonly mode: Mode }

function AccentTile({ accent, title, mode }: TileProps) {
  const host = useRef<HTMLDivElement>(null)
  const reading = useColorReading(host, readAccent, 'calm')
  return (
    <ColorScope ref={host} mode={mode} accent={accent} data-recipe="surface" data-level="raised" data-surface="" data-inset="card-small" className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <Text variant="label">{title}</Text>
        <Text variant="description">{reading ? `${reading.white ? 'White' : 'Black'} ${shownRatio(reading.label)}` : '…'}</Text>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="solid" size="md" hug>
          Save
        </Button>
        <Switch size="md" defaultChecked aria-label={`Switch, ${title}, ${mode}`} />
        <Checkbox size="lg" defaultChecked aria-label={`Checkbox, ${title}, ${mode}`} />
        <Badge size="sm" tone="accent">
          New
        </Badge>
      </div>
      <Progress aria-label={`Progress, ${title}, ${mode}`} value={64} max={100} />
    </ColorScope>
  )
}

function Verdict() {
  const [probes, readings] = useBothModes(readAccent, { pace: 'calm', accent: customAccent })
  const meanings = new Set(MODES.flatMap(({ mode }) => readings?.[mode].meaning ?? []))
  return (
    <>
      {probes}
      <ul className="flex flex-col gap-1">
        {MODES.map(({ mode, page }) => {
          const own = readings?.[mode].page
          return <li key={mode}>{own === undefined ? '…' : `${shownRatio(own)} on the ${page}${own < LEAST.mark ? ', hard to spot' : ''}`}</li>
        })}
        {meanings.size > 0 && <li>{`This hue already means ${MEANINGS.format(meanings)}, so a button in it looks like a message.`}</li>}
      </ul>
    </>
  )
}

function OwnAccent() {
  const tiles = useRef<HTMLDivElement>(null)
  const [own, setOwn] = useState<AccentColor>(FIRST_OWN)
  return (
    <Scope ref={tiles} values={{ [accentInput]: own }} className="grid gap-4 @2xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col items-start gap-3">
        <div className="flex items-center gap-2">
          <OwnDot color={own} chosen painted={() => tiles.current} onChoose={setOwn} />
          <Text variant="label">Your own color</Text>
        </div>
        <Text as="p" variant="description">
          Any color works. The other tones, the label on it and the ring come from the same rule as in the twenty below.
        </Text>
        <Verdict />
      </div>
      {MODES.map(({ mode, title }) => (
        <AccentTile key={mode} accent={customAccent} title={title} mode={mode} />
      ))}
    </Scope>
  )
}

// ── Lesson ────────────────────────────────────────────────────────────────────

export function ColorAccents() {
  const pageMode = usePageMode()
  const [picked, setPicked] = useState<Mode>()
  const mode = picked ?? pageMode
  return (
    <div className="@container flex flex-col gap-8">
      <OwnAccent />
      <div className="flex flex-col gap-4">
        <div className="flex">
          <ToggleGroup aria-label="Mode of the twenty accents" value={mode} onValueChange={(value) => setPicked(value === 'dark' ? 'dark' : 'light')}>
            {MODES.map((option) => (
              <ToggleGroupItem key={option.mode} value={option.mode}>
                {option.title}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <ColorScope mode={mode} data-recipe="surface" data-variant="stage" className="block">
          <ul className="grid grid-cols-1 gap-3 @xs:grid-cols-2 @2xl:grid-cols-4">
            {NAMES.map((name) => (
              <li key={name} className="min-w-0">
                <AccentTile accent={name} title={titleOf(name)} mode={mode} />
              </li>
            ))}
          </ul>
        </ColorScope>
      </div>
    </div>
  )
}
