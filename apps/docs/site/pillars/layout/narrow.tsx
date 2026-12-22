'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'
import { Scope } from '../paint'
import { pixelsOf } from '../shape/corners'
import { Stage } from '../stage'
import { useReading } from '../use-reading'

const WIDTH = { min: 260, max: 640, start: 380 }

function readRoom(host: HTMLElement): number {
  const card = host.querySelector('[data-component="card"]')
  return card ? card.clientWidth - pixelsOf(card, 'padding-left') - pixelsOf(card, 'padding-right') : 0
}

export function Narrow({ width: narrow }: { readonly width: number }) {
  const host = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(WIDTH.start)
  const room = Math.round(useReading(host, readRoom) ?? 0)
  const wide = room >= narrow
  return (
    <div className="flex flex-col gap-card">
      <Stage height="large">
        <div className="flex min-h-72 w-full items-center justify-center">
          <Scope ref={host} values={{ '--_wide': `${width}px` }} paint={{ width: '--_wide' }} className="max-w-full min-w-0">
            <Card container>
              <CardHeader level={3} title="New chapter" description="You can change all of it later" />
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input defaultValue="Winter light" />
              </Field>
              <Field>
                <FieldLabel>Read aloud</FieldLabel>
                <FieldDescription>With the voice you chose</FieldDescription>
                <Switch defaultChecked />
              </Field>
              <CardActions>
                <Button variant="soft">Cancel</Button>
                <Button variant="solid">Create</Button>
              </CardActions>
            </Card>
          </Scope>
        </div>
      </Stage>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-card">
        <div className="w-72 max-w-full">
          <Slider label="Card" min={WIDTH.min} max={WIDTH.max} step={4} value={width} onValueChange={setWidth} format={(value) => `${value} px`} />
        </div>
        <div className="flex min-h-7 items-center gap-group">
          <Badge size="sm">{wide ? 'Side by side' : 'One under the other'}</Badge>
          <Text variant="description">{`${room} px of room inside`}</Text>
        </div>
      </div>
    </div>
  )
}
