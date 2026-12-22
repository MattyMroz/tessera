'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Heading } from '@mattymroz/tessera/heading'
import { Input } from '@mattymroz/tessera/input'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { Progress } from '@mattymroz/tessera/progress'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { PercentSlider } from '../percent-slider'
import { Scope } from './paint'

// ── Constants ─────────────────────────────────────────────────────────────────

const VIEWS = ['Page', 'Strip', 'Spread'] as const
const FITS = ['Width', 'Height', 'Original'] as const

const STATES = [
  { tone: 'success', title: 'Done' },
  { tone: 'info', title: 'Waiting' },
  { tone: 'warning', title: 'Low on space' },
  { tone: 'danger', title: 'Failed' },
] as const

const percent = (value: number) => `${value}%`

// ── Scenes ────────────────────────────────────────────────────────────────────

function Views({ name }: { readonly name: string }) {
  return (
    <ToggleGroup aria-label={`View, ${name}`} defaultValue="Strip">
      {VIEWS.map((view) => (
        <ToggleGroupItem key={view} value={view}>
          {view}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export function ReaderScene({ name }: { readonly name: string }) {
  return (
    <Card>
      <CardHeader level={3} title="Winter, chapter 12" description="38 pages, translated on Monday" action={<Badge tone="accent">New</Badge>} />
      <div className="flex flex-col gap-card">
        <Views name={name} />
        <PercentSlider label="Brightness" value={60} />
        <div className="flex flex-col gap-group">
          <Switch defaultChecked>Turn pages by itself</Switch>
          <Checkbox defaultChecked>Keep a copy on this computer</Checkbox>
          <Checkbox>Send it to the phone</Checkbox>
        </div>
        <Progress label="Cleaning pages" value={64} max={100} format={percent} />
        <div className="flex flex-wrap gap-group">
          {STATES.map(({ tone, title }) => (
            <Badge key={title} tone={tone} dot>
              {title}
            </Badge>
          ))}
        </div>
      </div>
      <CardActions>
        <Button variant="soft">Cancel</Button>
        <Button variant="solid">Export</Button>
      </CardActions>
    </Card>
  )
}

function Places({ name }: { readonly name: string }) {
  return (
    <Nav aria-label={`Places, ${name}`}>
      <NavItem href="#versions" current trail={38}>
        Library
      </NavItem>
      <NavItem href="#versions" trail={4}>
        Notes
      </NavItem>
      <NavItem href="#versions">Voices</NavItem>
    </Nav>
  )
}

export function ChoiceScene({ name }: { readonly name: string }) {
  return (
    <div className="p-3">
      <Card>
        <CardHeader level={4} title="Reading" />
        <div className="flex flex-col gap-card">
          <Views name={name} />
          <ToggleGroup aria-label={`Fit, ${name}`} defaultValue="Width">
            {FITS.map((fit) => (
              <ToggleGroupItem key={fit} value={fit}>
                {fit}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <PercentSlider label="Brightness" value={60} />
          <div className="flex justify-end gap-group">
            <Button variant="soft">Cancel</Button>
            <Button variant="solid">Save</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export type Dose = 'calm' | 'loud' | 'flooded'

const FLOODED = {
  paint: { background: '--ts-color-tint', borderRadius: '--ts-space-group' },
  values: { '--ts-color-label': 'var(--ts-color-on-tint)', '--ts-color-secondary-label': 'var(--ts-color-on-tint)' },
} as const

export function LibraryScene({ name, dose = 'calm' }: { readonly name: string; readonly dose?: Dose }) {
  const plane = dose === 'flooded' ? FLOODED : {}
  const second = dose === 'calm' ? 'soft' : 'solid'
  return (
    <div className="@container">
      <div className="flex flex-col gap-2 p-2">
        <Scope {...plane} className="flex items-center justify-between gap-2 px-3 py-2">
          <Text variant="label">Library</Text>
          <Button variant={second} hug>
            Filter
          </Button>
        </Scope>
        <div className="grid grid-cols-1 items-start gap-2 @md:grid-cols-[9rem_minmax(0,1fr)]">
          <Scope {...plane} className="min-w-0 p-1">
            <Places name={name} />
          </Scope>
          <Card>
            <CardHeader level={4} title="Chapter 12" description="38 pages" action={<Badge tone="accent">New</Badge>} />
            <div className="flex flex-col gap-card">
              <Switch defaultChecked>Turn pages by itself</Switch>
              <Checkbox defaultChecked>Keep a copy</Checkbox>
              <Progress label="Cleaning pages" value={64} max={100} format={percent} />
              <div className="flex justify-end gap-group">
                <Button variant={second}>Cancel</Button>
                <Button variant="solid">Export</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function NewProject({ name }: { readonly name: string }) {
  return (
    <div data-recipe="surface" data-level="modal" data-surface="" data-inset="dialog" className="flex flex-col gap-card">
      <Heading level={4}>New project</Heading>
      <Text variant="description">A window over the page.</Text>
      <Input aria-label={`Name, ${name}`} placeholder="Name" />
      <div className="flex justify-end gap-group">
        <Button variant="soft">Cancel</Button>
        <Button variant="solid">Create</Button>
      </div>
    </div>
  )
}

export function WorkScene({ name }: { readonly name: string }) {
  return (
    <div className="flex flex-col gap-2 p-2">
      <Places name={name} />
      <Scope className="flex flex-col gap-3 p-3" paint={{ background: '--ts-color-secondary-background', borderRadius: '--ts-space-group' }}>
        <Card>
          <CardHeader level={4} title="Reading" />
          <div className="flex flex-col gap-card">
            <Views name={name} />
            <PercentSlider label="Brightness" value={60} />
            <Checkbox>Send it to the phone</Checkbox>
          </div>
        </Card>
        <NewProject name={name} />
      </Scope>
    </div>
  )
}
