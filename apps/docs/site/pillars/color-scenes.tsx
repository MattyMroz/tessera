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

// ── Constants ─────────────────────────────────────────────────────────────────

const VIEWS = ['Page', 'Strip', 'Spread'] as const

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
    <div className="@container p-group">
      <div className="grid gap-group @xs:grid-cols-[8rem_minmax(0,1fr)]">
        <div className="py-group">
          <Places name={name} />
        </div>
        <div data-recipe="surface" data-variant="stage" className="block">
          <div className="flex flex-col gap-card">
            <Card>
              <CardHeader level={4} title="Reading" />
              <div className="flex flex-col gap-card">
                <Views name={name} />
                <PercentSlider label="Brightness" value={60} />
                <Checkbox>Send it to the phone</Checkbox>
              </div>
            </Card>
            <NewProject name={name} />
          </div>
        </div>
      </div>
    </div>
  )
}
