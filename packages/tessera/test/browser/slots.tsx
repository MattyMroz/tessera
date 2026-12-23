import { Alert } from '@mattymroz/tessera/alert'
import { THRESHOLDS } from '@mattymroz/tessera/blocks/group'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Icon as Glyph } from '@mattymroz/tessera/icon'
import { Input } from '@mattymroz/tessera/input'
import { Link as Address } from '@mattymroz/tessera/link'
import { Spinner as Busy } from '@mattymroz/tessera/spinner'
import { Text as Words } from '@mattymroz/tessera/text'
import Bell from 'lucide-react/icons/bell'
import type { ComponentType, ReactNode } from 'react'
import type { SlotName } from './slot-names'

type SlotProps = { readonly children: ReactNode }

const LOOKS = ['solid', 'soft', 'raised', 'ghost'] as const
const LATER = <Button variant="ghost">Later</Button>

export const SLOTS: Readonly<Record<SlotName, ComponentType<SlotProps>>> = {
  aside: ({ children }) => (
    <Card title="Beside a name">
      <Field aside label="Name">
        {children}
      </Field>
    </Card>
  ),
  name: ({ children }) => (
    <Group>
      <Field label="Plain">
        <Input defaultValue="Hamburg" />
      </Field>
      <Field label="Name" end={children}>
        <Input defaultValue="Hamburg" />
      </Field>
    </Group>
  ),
  fields: ({ children }) => (
    <Group>
      <Field label="Name" hint="Only here">
        <Input defaultValue="Hamburg" />
      </Field>
      {children}
    </Group>
  ),
  end: ({ children }) => <Input label="Place" defaultValue="Hamburg" end={children} />,
  words: ({ children }) => (
    <Group>
      {LOOKS.map((look) => (
        <Button key={look} variant={look}>
          Go {children}
        </Button>
      ))}
    </Group>
  ),
  head: ({ children }) => (
    <Card title="Head" action={children}>
      <Words>Under it</Words>
    </Card>
  ),
  actions: ({ children }) => (
    <Card
      title="Actions"
      actions={
        <>
          {LATER}
          {children}
        </>
      }
    />
  ),
  alert: ({ children }) => (
    <Alert
      title="Alert"
      actions={
        <>
          {LATER}
          {children}
        </>
      }
    />
  ),
}

export function Stacks() {
  return THRESHOLDS.map((below) => (
    <Card key={below} title={below}>
      <Group below={below}>
        {LATER}
        <Button>Replace everything</Button>
      </Group>
    </Card>
  ))
}

export function Icon() {
  return (
    <Glyph>
      <Bell />
    </Glyph>
  )
}

export function Bare() {
  return <Bell />
}

export function Spinner() {
  return <Busy label="Wait" />
}

export function Text() {
  return <Words>px</Words>
}

export function Link() {
  return <Address href="#more">More</Address>
}
