'use client'

import { Card } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Collapsible } from '@mattymroz/tessera/collapsible'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import SlidersHorizontal from 'lucide-react/icons/sliders-horizontal'
import { useState } from 'react'

export function Preview() {
  return (
    <Card title="Export">
      <Field label="Name of the file">
        <Input defaultValue="night-train-12" />
      </Field>
      <Collapsible title="More options" defaultOpen>
        <Group axis="column" gap="seam">
          <Checkbox defaultChecked>With the cover</Checkbox>
          <Checkbox>With the notes</Checkbox>
          <Checkbox>One file for every page</Checkbox>
        </Group>
      </Collapsible>
    </Card>
  )
}

export function Controlled() {
  const [isOpen, setOpen] = useState(false)
  return (
    <Card title="Details">
      <Switch checked={isOpen} onCheckedChange={setOpen}>
        Show the details
      </Switch>
      <Collapsible icon={<SlidersHorizontal />} title="Chapter 12" end="24 pages" open={isOpen} onOpenChange={setOpen}>
        118 bubbles, 2 of them empty. Read by 4 people since Monday.
      </Collapsible>
    </Card>
  )
}

export function Extremes() {
  return (
    <Card>
      <Collapsible title="A title that is long enough to take more than one line when the card is as narrow as this one" level={2} defaultOpen>
        Averyveryverylongwordwithoutasinglespaceinsideit
      </Collapsible>
      <Collapsible title="Out of use" disabled>
        Nobody sees this.
      </Collapsible>
      <Collapsible title="Empty" defaultOpen>
        {null}
      </Collapsible>
    </Card>
  )
}
