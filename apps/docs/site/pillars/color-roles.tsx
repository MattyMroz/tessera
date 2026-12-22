'use client'

import { Code } from '@mattymroz/tessera/code'
import { Heading } from '@mattymroz/tessera/heading'
import { Separator } from '@mattymroz/tessera/separator'
import { Text } from '@mattymroz/tessera/text'
import { oklchOfLinear } from '@mattymroz/tessera/theme/color-math'
import { COLOR_PAIRS, LEAST } from '@mattymroz/tessera/theme/color-spec'
import { ROLE_GROUPS, type RoleFact, type RoleLook } from './color-facts'
import { differencesIn, paintsIn, shownRatio, useBothModes, type Differences } from './color-measure'
import { ColorScope, type Mode } from './color-scope'
import { Painted } from './paint'

// ── Constants ─────────────────────────────────────────────────────────────────

const MODES = [
  { mode: 'light', title: 'Light' },
  { mode: 'dark', title: 'Dark' },
] as const

const FACTS = ROLE_GROUPS.flatMap(({ roles }) => roles)
const PAIRS = COLOR_PAIRS.filter(({ name }) => FACTS.some(({ pair }) => pair === name))
const UNPAIRED = FACTS.filter(({ pair }) => pair === undefined)

// ── Readings ──────────────────────────────────────────────────────────────────

type RoleReadings = { readonly differences: Differences; readonly lightness: ReadonlyMap<string, number> }

function readRoles(host: HTMLElement): RoleReadings {
  const paints = paintsIn(host, UNPAIRED.map(({ name }) => [`var(--ts-color-${name})`, 'var(--ts-color-background)']))
  return {
    differences: differencesIn(host, PAIRS),
    lightness: new Map(UNPAIRED.map(({ name }, index) => [name, oklchOfLinear(paints[index] ?? [0, 0, 0])[0]])),
  }
}

// ── Swatches ──────────────────────────────────────────────────────────────────

function Look({ look, name }: { readonly look: RoleLook; readonly name: string }) {
  const variable = `--ts-color-${name}` as const
  if (look === 'plane') return <Painted className="block size-full" paint={{ background: variable }} />
  if (look === 'line') return <Painted className="block h-px w-6" paint={{ background: variable }} />
  if (look === 'fill') return <Painted className="block size-5" paint={{ background: variable, borderRadius: '--ts-space-card', boxShadow: '--ts-depth-raised-shadow' }} />
  return (
    <Painted data-recipe={look === 'code' ? 'code' : 'text'} data-variant={look === 'code' ? undefined : 'title'} paint={{ color: variable }}>
      Aa
    </Painted>
  )
}

function TwoModes({ look, name }: { readonly look: RoleLook; readonly name: string }) {
  return (
    <Painted aria-hidden="true" className="grid h-11 w-22 grid-cols-2 overflow-clip" paint={{ borderRadius: '--ts-space-group', boxShadow: '--ts-depth-raised-shadow' }}>
      {MODES.map(({ mode }) => (
        <ColorScope key={mode} mode={mode} data-recipe="surface" data-variant="page" className="grid place-items-center">
          <Look look={look} name={name} />
        </ColorScope>
      ))}
    </Painted>
  )
}

// ── Rows ──────────────────────────────────────────────────────────────────────

function Measured({ fact, readings }: { readonly fact: RoleFact; readonly readings: RoleReadings | undefined }) {
  const difference = readings?.differences.get(fact.pair ?? '')
  const lightness = readings?.lightness.get(fact.name)
  const pair = PAIRS.find(({ name }) => name === fact.pair)
  if (!pair || !difference) return <span className="tabular-nums">{lightness === undefined ? '' : `${(lightness * 100).toFixed(1)}%`}</span>
  const least = LEAST[pair.kind]
  return (
    <span className="flex flex-col">
      <span>{shownRatio(difference.value)}</span>
      <Text variant="description">{difference.value < least ? `on ${difference.on}, under ${least}` : `on ${difference.on}`}</Text>
    </span>
  )
}

function RoleRow({ fact, readings }: { readonly fact: RoleFact; readonly readings: Readonly<Record<Mode, RoleReadings>> | undefined }) {
  return (
    <li className="flex flex-col gap-3">
      <Separator />
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 @2xl:grid-cols-[5.5rem_minmax(0,8fr)_minmax(0,3fr)_minmax(0,3fr)_minmax(0,9fr)]">
        <TwoModes look={fact.look} name={fact.name} />
        <div className="flex min-w-0 flex-col items-start gap-1">
          <Code>{fact.name}</Code>
          <Text as="p">{fact.job}</Text>
        </div>
        {MODES.map(({ mode, title }) => (
          <div key={mode} className="col-start-2 flex gap-2 @2xl:col-start-auto">
            <span className="w-10 @2xl:sr-only">{title}</span>
            <Measured fact={fact} readings={readings?.[mode]} />
          </div>
        ))}
        <div className="col-start-2 @2xl:col-start-auto">
          <Text as="p" variant="description">
            {fact.why}
          </Text>
        </div>
      </div>
    </li>
  )
}

function ColumnNames() {
  return (
    <div aria-hidden="true" className="hidden gap-x-4 @2xl:grid @2xl:grid-cols-[5.5rem_minmax(0,8fr)_minmax(0,3fr)_minmax(0,3fr)_minmax(0,9fr)]">
      <Text variant="description">Light, dark</Text>
      <Text variant="description">Name and job</Text>
      <Text variant="description">In the light</Text>
      <Text variant="description">In the dark</Text>
      <Text variant="description">Why this one</Text>
    </div>
  )
}

export function ColorRoles() {
  const [probes, readings] = useBothModes(readRoles)
  return (
    <div className="@container flex flex-col gap-12">
      {probes}
      {ROLE_GROUPS.map(({ title, text, roles }) => (
        <section key={title} aria-label={title} className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 pb-2">
            <Heading level={3}>{title}</Heading>
            <Text as="p" variant="description">
              {text}
            </Text>
          </div>
          <ColumnNames />
          <ul className="flex flex-col gap-3">
            {roles.map((fact) => (
              <RoleRow key={fact.name} fact={fact} readings={readings} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
