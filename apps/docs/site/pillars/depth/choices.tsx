'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import ChevronDown from 'lucide-react/icons/chevron-down'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import { useRef } from 'react'
import { ListSample } from '../list-sample'
import { Painted, Scope, type PillarOverrides } from '../paint'
import { useReading } from '../use-reading'
import { Versions } from '../versions'
import { twice, weaker } from './levels'

// ── Constants ─────────────────────────────────────────────────────────────────

const RANGES = ['Day', 'Week']
const ACTIONS = [
  { name: 'Rename', icon: <Pencil /> },
  { name: 'Duplicate', icon: <Copy /> },
]
const SHADOWS = ['--ts-depth-base-shadow', '--ts-depth-raised-shadow', '--ts-depth-overlay-shadow', '--ts-depth-modal-shadow'] as const
const COVER = ['info', 'success', 'warning', 'danger'] as const

// ── Shadows ───────────────────────────────────────────────────────────────────

type Strength = (shadow: string) => string

const half: Strength = (shadow) => weaker(shadow, 0.5)

const same: Strength = (shadow) => shadow

function readShadows(): readonly (readonly [name: string, shadow: string])[] {
  const style = getComputedStyle(document.documentElement)
  return SHADOWS.map((name) => [name, style.getPropertyValue(name)])
}

function Shadowed({ strength }: { readonly strength: Strength }) {
  const host = useRef<HTMLDivElement>(null)
  const shadows = useReading(host, readShadows)
  const values: PillarOverrides = Object.fromEntries(shadows?.map(([name, shadow]) => [name, strength(shadow)]) ?? [])
  return (
    <Scope ref={host} values={values} className="w-72 max-w-full">
      <Card>
        <CardHeader level={4} title="Weekly report" description="Mondays, to four people" />
        <ToggleGroup aria-label="Range" defaultValue="Week">
          {RANGES.map((range) => (
            <ToggleGroupItem key={range} value={range}>
              {range}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <CardActions>
          <Button variant="soft" iconEnd={<ChevronDown />}>
            Actions
          </Button>
        </CardActions>
      </Card>
      <div className="relative -mt-4 mr-5 ml-auto w-40">
        <ListSample label="Actions" rows={ACTIONS} />
      </div>
    </Scope>
  )
}

// ── Glass ─────────────────────────────────────────────────────────────────────

const THIN = {
  '--ts-depth-backdrop': 'blur(40px)',
  '--ts-depth-overlay-bg': 'color-mix(in oklab, var(--_ts-depth-overlay-fill) 60%, transparent)',
}

function OverPage({ material, values }: { readonly material: 'solid' | 'translucent'; readonly values?: PillarOverrides }) {
  return (
    <Scope data-material={material} values={values} className="relative w-72 max-w-full py-group">
      <div className="flex flex-col gap-card">
        <div className="grid grid-cols-4 gap-inset">
          {COVER.map((color) => (
            <Painted key={color} className="block h-20" paint={{ background: `--ts-color-${color}`, borderRadius: '--ts-shape-joint' }} />
          ))}
        </div>
        <Text as="p">Winter came early that year. The harbour froze before the last boat was in, and the lamps on the pier burned all night so the fishermen could find the shore.</Text>
      </div>
      <div className="absolute -inset-x-3 top-10">
        <div data-recipe="surface" data-level="overlay" data-surface="" data-inset="group" className="flex flex-col gap-group">
          <Heading level={4}>Share the chapter</Heading>
          <Text as="p" variant="description">
            Anyone with the link can read it.
          </Text>
          <div className="flex justify-end">
            <Button variant="soft">Copy link</Button>
          </div>
        </div>
      </div>
    </Scope>
  )
}

// ── Choice ────────────────────────────────────────────────────────────────────

export function DepthChoices() {
  return (
    <div className="flex flex-col gap-16">
      <Versions
        name="pillar-depth"
        question="How strong is the shadow?"
        versions={[
          {
            id: 'A',
            title: 'Quiet',
            good: 'Paper on paper. Many cards on one page stay calm.',
            bad: 'On a pale screen a white card melts into the white page.',
            sample: <Shadowed strength={half} />,
          },
          {
            id: 'B',
            title: 'Medium',
            good: 'The edge is clear and the shadow is still not a thing you look at. The site uses it now.',
            bad: 'A page full of cards has a little noise around every one.',
            pick: true,
            sample: <Shadowed strength={same} />,
          },
          {
            id: 'C',
            title: 'Deep',
            good: 'A menu stands well above the page, also on a bad screen.',
            bad: 'White looks dirty around every card.',
            sample: <Shadowed strength={twice} />,
          },
        ]}
      />
      <Versions
        name="pillar-depth-glass"
        question="Solid or glass?"
        text="Only for popovers and windows. A card, a menu and a tooltip are always solid."
        versions={[
          {
            id: 'A',
            title: 'Solid',
            good: 'Text reads the same over anything, and it costs nothing to draw. The site uses it now.',
            bad: 'You do not see what is under it.',
            pick: true,
            sample: <OverPage material="solid" />,
          },
          {
            id: 'B',
            title: 'Frosted',
            good: 'A breath of color comes through, so the window belongs to the page.',
            bad: 'The browser has to blur the page under it.',
            sample: <OverPage material="translucent" />,
          },
          {
            id: 'C',
            title: 'Thin glass',
            good: 'You still feel the page under the window.',
            bad: 'The colors under it stain the plate, so its text is harder to read.',
            sample: <OverPage material="translucent" values={THIN} />,
          },
        ]}
      />
    </div>
  )
}
