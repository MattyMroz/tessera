'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { Tree } from '@mattymroz/tessera/tree'
import Archive from 'lucide-react/icons/archive'
import Image from 'lucide-react/icons/image'
import Inbox from 'lucide-react/icons/inbox'
import PanelLeft from 'lucide-react/icons/panel-left'
import Send from 'lucide-react/icons/send'
import Type from 'lucide-react/icons/type'
import { useState } from 'react'

const LAYERS = [
  { id: 'title', label: 'Title', icon: <Type /> },
  { id: 'cover', label: 'Cover', icon: <Image /> },
  { id: 'date', label: 'Date', icon: <Type /> },
]

const EVEN = [1, 1]

export function Preview() {
  return (
    <div className="h-72 w-full">
      <Splitter>
        <SplitterPanel share={2} min={128} collapsible>
          <Card>
            <CardHeader title="Layers" level={3} />
            <Tree aria-label="Layers" nodes={LAYERS} defaultSelected="cover" />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Layers" />
        <SplitterPanel share={3} min={160}>
          <Card>
            <CardHeader title="Poster" level={3} description="1080 × 1350 px" />
            <Text as="p">Drag the space between two islands. Past the smallest size it resists, and a side island closes.</Text>
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Poster" />
        <SplitterPanel share={2} min={128} collapsible>
          <Card>
            <CardHeader title="Cover" level={3} />
            <div className="grid gap-inset">
              <NumberField aria-label="X" start="X" defaultValue={120} />
              <NumberField aria-label="Y" start="Y" defaultValue={48} />
              <NumberField aria-label="Width" start="W" min={1} defaultValue={840} />
              <NumberField aria-label="Height" start="H" min={1} defaultValue={560} />
            </div>
          </Card>
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

export function Follow() {
  return (
    <div className="h-56 w-full">
      <Splitter>
        <SplitterPanel min={96}>
          <Card>
            <CardHeader title="Notes" level={3} />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Notes" />
        <SplitterPanel min={96}>
          <Card>
            <CardHeader title="Draft" level={3} />
          </Card>
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

export function Center() {
  return (
    <div className="h-56 w-full">
      <Splitter variant="center">
        <SplitterPanel min={96}>
          <Card>
            <CardHeader title="Notes" level={3} />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Notes" />
        <SplitterPanel min={96}>
          <Card>
            <CardHeader title="Draft" level={3} />
          </Card>
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

export function Line() {
  return (
    <div className="grid h-56 w-full grid-cols-1">
      <Card>
        <Splitter variant="line">
          <SplitterPanel min={72}>
            <CardHeader title="Notes" level={3} />
          </SplitterPanel>
          <SplitterHandle aria-label="Notes" />
          <SplitterPanel min={72}>
            <div className="ps-card">
              <CardHeader title="Draft" level={3} />
            </div>
          </SplitterPanel>
        </Splitter>
      </Card>
    </div>
  )
}

export function Sidebar() {
  const [hidden, setHidden] = useState(false)
  return (
    <div className="h-56 w-full">
      <Splitter>
        <SplitterPanel share={1} min={132} collapsible collapsed={hidden} onCollapsedChange={setHidden}>
          <Card>
            <Nav aria-label="Mail">
              <NavItem href="#examples" icon={<Inbox />} trail="4" current>
                Inbox
              </NavItem>
              <NavItem href="#examples" icon={<Send />}>
                Sent
              </NavItem>
              <NavItem href="#examples" icon={<Archive />}>
                Archive
              </NavItem>
            </Nav>
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Mail" />
        <SplitterPanel share={2} min={200}>
          <Card>
            <CardHeader
              title="Drawings for the kitchen"
              level={3}
              description="From Ola, 9:40"
              action={<Button size="md" icon={<PanelLeft />} aria-label={hidden ? 'Show the mailboxes' : 'Hide the mailboxes'} onClick={() => setHidden(!hidden)} />}
            />
            <Text as="p">The window moved 20 cm to the left, so the sink fits under it now.</Text>
          </Card>
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

export function Rows() {
  return (
    <div className="h-80 w-full">
      <Splitter>
        <SplitterPanel share={2} min={96}>
          <Splitter orientation="vertical">
            <SplitterPanel min={64}>
              <Card>
                <CardHeader title="Outline" level={3} />
              </Card>
            </SplitterPanel>
            <SplitterHandle aria-label="Outline" />
            <SplitterPanel min={64} collapsible>
              <Card>
                <CardHeader title="Notes" level={3} />
              </Card>
            </SplitterPanel>
          </Splitter>
        </SplitterPanel>
        <SplitterHandle aria-label="Side column" />
        <SplitterPanel share={3} min={120}>
          <Card>
            <CardHeader title="Chapter 3" level={3} description="1,240 words" />
          </Card>
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

export function Remembered() {
  const [shares, setShares] = useState<readonly number[]>(EVEN)
  const [code = 1, result = 1] = shares
  return (
    <div className="flex h-56 w-full flex-col items-start gap-group">
      <Splitter onSharesChange={setShares}>
        <SplitterPanel share={code} min={96}>
          <Card>
            <CardHeader title="Code" level={3} />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Code" />
        <SplitterPanel share={result} min={96}>
          <Card>
            <CardHeader title="Result" level={3} />
          </Card>
        </SplitterPanel>
      </Splitter>
      <Button variant="soft" size="md" onClick={() => setShares(EVEN)}>
        Even out
      </Button>
    </div>
  )
}
