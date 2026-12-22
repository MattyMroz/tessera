'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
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

const OUTLINE = [
  { id: 'one', label: 'Chapter 1' },
  { id: 'two', label: 'Chapter 2' },
  { id: 'three', label: 'Chapter 3' },
]

const MAGNETS: Readonly<Record<string, readonly number[]>> = { Half: [1 / 2], Quarters: [1 / 4, 1 / 2, 3 / 4], Off: [] }

const EVEN = [1, 1]

export function Preview() {
  return (
    <div className="h-64 w-full">
      <Splitter>
        <SplitterPanel share={3} min={128} collapsible>
          <Card>
            <CardHeader title="Layers" level={2} />
            <Tree aria-label="Layers" nodes={LAYERS} defaultSelected="cover" />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Layers" />
        <SplitterPanel share={5} min={208}>
          <Splitter orientation="vertical">
            <SplitterPanel min={88}>
              <Card>
                <CardHeader title="Poster" level={2} description="1080 × 1350 px" />
              </Card>
            </SplitterPanel>
            <SplitterHandle aria-label="Poster" />
            <SplitterPanel min={104} collapsible>
              <Card>
                <CardHeader title="Cover" level={2} />
                <div className="grid grid-cols-2 gap-group">
                  <NumberField aria-label="Width" start="W" min={1} defaultValue={840} />
                  <NumberField aria-label="Height" start="H" min={1} defaultValue={560} />
                </div>
              </Card>
            </SplitterPanel>
          </Splitter>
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

export function Columns() {
  return (
    <div className="h-64 w-full">
      <Splitter>
        <SplitterPanel share={2} min={140} collapsible>
          <Card>
            <CardHeader title="Outline" level={3} />
            <Tree aria-label="Outline" nodes={OUTLINE} defaultSelected="two" />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Outline" />
        <SplitterPanel share={3} min={160}>
          <Card>
            <CardHeader title="Chapter 2" level={3} description="1,240 words" />
            <Text as="p">The train was late again, so the whole town was waiting on the platform.</Text>
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Chapter 2" />
        <SplitterPanel share={2} min={128} collapsible>
          <Card>
            <CardHeader title="Notes" level={3} />
            <Text as="p">Name the town here.</Text>
          </Card>
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

export function Magnets() {
  const [where, setWhere] = useState('Half')
  return (
    <div className="flex h-64 w-full flex-col items-center gap-group">
      <Splitter snap={MAGNETS[where] ?? []}>
        <SplitterPanel share={2} min={96}>
          <Card>
            <CardHeader title="Original" level={3} />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Original" />
        <SplitterPanel share={3} min={96}>
          <Card>
            <CardHeader title="Translation" level={3} />
          </Card>
        </SplitterPanel>
      </Splitter>
      <ToggleGroup aria-label="Where the edge holds" value={where} onValueChange={setWhere}>
        {Object.keys(MAGNETS).map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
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
