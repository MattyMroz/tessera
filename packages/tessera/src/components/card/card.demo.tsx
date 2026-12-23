'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Progress } from '@mattymroz/tessera/progress'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Ellipsis from 'lucide-react/icons/ellipsis'
import Plus from 'lucide-react/icons/plus'
import { useState } from 'react'

export function Preview() {
  return (
    <Card
      title="Publish chapter 12"
      description="Readers see it as soon as you confirm. You can take it back for a day."
      actions={
        <>
          <Button variant="ghost">Later</Button>
          <Button>Publish</Button>
        </>
      }
    >
      <ToggleGroup label="Who can read it" defaultValue="all">
        <ToggleGroupItem value="all">Everyone</ToggleGroupItem>
        <ToggleGroupItem value="members">Members</ToggleGroupItem>
        <ToggleGroupItem value="link">With a link</ToggleGroupItem>
      </ToggleGroup>
    </Card>
  )
}

export function WithAction() {
  return (
    <Group columns="fit">
      <Card title="Series" description="Everything in your library." action={<Button icon={<Plus />}>Add</Button>}>
        <Text>240 titles, 14 of them open.</Text>
      </Card>
      <Card title="Members" action={<Button variant="ghost" icon={<Ellipsis />} label="More about members" />}>
        <Text>Ada, Alan, Grace and Margaret.</Text>
      </Card>
      <Card title="Storage" action={<Button variant="ghost">Manage</Button>}>
        <Text>8.1 GB of 20 GB.</Text>
      </Card>
    </Group>
  )
}

export function Pressed() {
  const [picked, pick] = useState(0)
  return (
    <Group columns="fit">
      <Card as="a" href="#chapter-12" title="Chapter 12" description="Opened yesterday, 24 pages.">
        <Progress label="Read" value={40} />
      </Card>
      <Card as="button" onClick={() => pick(picked + 1)} title="Surprise me" description={`A chapter from the library, ${picked} so far.`} />
      <Card as="button" disabled title="Chapter 13" description="Nobody has drawn it yet." />
    </Group>
  )
}

export function OwnMode() {
  return (
    <Group columns={2}>
      <Card mode="light" title="A light card" description="It keeps its own mode on every page." actions={<Button variant="soft">Change</Button>} />
      <Card mode="dark" title="A dark card" description="It keeps its own mode on every page." actions={<Button variant="soft">Change</Button>} />
    </Group>
  )
}

export function Extremes() {
  return (
    <Group columns="fit">
      <Card>Plain words without a title.</Card>
      <Card title="A title that is long enough to take two lines when the card gets narrow" action={<Button variant="ghost" icon={<Ellipsis />} label="More" />} />
      <Card title="Averyveryverylongwordwithoutasinglespaceinsideit" description="https://tessera.example/chapters/12/pages/3/bubbles/14/history/2026-12-23" />
    </Group>
  )
}
