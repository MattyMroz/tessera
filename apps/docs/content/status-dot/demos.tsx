'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { StatusDot } from '@mattymroz/tessera/status-dot'

const SERVICES = [
  { name: 'Reader', variant: 'full', tone: 'success', state: 'Working' },
  { name: 'Translation', variant: 'live', tone: 'info', state: 'Updating' },
  { name: 'Voices', variant: 'minus', tone: 'warning', state: 'Slow' },
  { name: 'Archive', variant: 'ring', tone: 'neutral', state: 'Switched off' },
] as const

export function Preview() {
  return (
    <div className="w-80 max-w-full">
      <Card>
        <CardHeader level={3} title="Services" />
        <ItemList aria-label="Services">
          {SERVICES.map(({ name, variant, tone, state }) => (
            <Item
              key={name}
              title={name}
              trail={
                <StatusDot size="sm" variant={variant} tone={tone}>
                  {state}
                </StatusDot>
              }
            />
          ))}
        </ItemList>
      </Card>
    </div>
  )
}

export function Shapes() {
  return (
    <>
      <StatusDot>Working</StatusDot>
      <StatusDot variant="ring">Off</StatusDot>
      <StatusDot variant="minus">Slow</StatusDot>
      <StatusDot variant="live">Updating</StatusDot>
    </>
  )
}

export function Colors() {
  return (
    <>
      <StatusDot tone="success">Working</StatusDot>
      <StatusDot tone="warning" variant="minus">
        Slow
      </StatusDot>
      <StatusDot tone="danger" variant="ring">
        Down
      </StatusDot>
    </>
  )
}

export function Recording() {
  return (
    <StatusDot variant="live" tone="danger" announce>
      Recording
    </StatusDot>
  )
}
