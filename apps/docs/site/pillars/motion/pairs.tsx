import { Button } from '@mattymroz/tessera/button'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import type { ReactNode } from 'react'
import type { Pair } from '../pairs'
import { Scope, type PillarOverrides } from '../paint'

// ── Samples ───────────────────────────────────────────────────────────────────

const RANGES = ['Day', 'Week', 'Month']
const SLOW = { '--ts-motion-duration-lead': '900ms', '--ts-motion-duration-trail': '1400ms' }
const DEEP = { '--ts-motion-press-scale': '0.75', '--ts-motion-duration-press-in': '200ms', '--ts-motion-duration-press-out': '600ms' }
const LONG = { '--ts-motion-duration-hover-out': '1200ms' }

function Try({ hint, values, children }: { readonly hint: string; readonly values?: PillarOverrides | undefined; readonly children: ReactNode }) {
  return (
    <Scope values={values} className="flex flex-col items-center gap-card">
      {children}
      <Text variant="description">{hint}</Text>
    </Scope>
  )
}

function Range({ values }: { readonly values?: PillarOverrides }) {
  return (
    <Try hint="Choose another one" values={values}>
      <ToggleGroup aria-label="Range" defaultValue="Day">
        {RANGES.map((range) => (
          <ToggleGroupItem key={range} value={range}>
            {range}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Try>
  )
}

function Press({ values }: { readonly values?: PillarOverrides }) {
  return (
    <Try hint="Press it" values={values}>
      <Button variant="soft" size="xl">
        Save
      </Button>
    </Try>
  )
}

function Hover({ values }: { readonly values?: PillarOverrides }) {
  return (
    <Try hint="Move over them" values={values}>
      <div className="flex gap-group">
        {['Cut', 'Copy', 'Paste'].map((name) => (
          <Button key={name}>{name}</Button>
        ))}
      </div>
    </Try>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const MOTION_PAIRS: readonly Pair[] = [
  {
    why: 'A motion shows where the choice went and is over before you look for it. If you wait for it, it is in the way.',
    good: <Range />,
    bad: <Range values={SLOW} />,
  },
  {
    why: 'A press is a nod, not a jump. The text has to stay where the eye left it.',
    good: <Press />,
    bad: <Press values={DEEP} />,
  },
  {
    why: 'A hover comes at once and leaves softly. A long trail leaves the light on where you no longer are.',
    good: <Hover />,
    bad: <Hover values={LONG} />,
  },
]
