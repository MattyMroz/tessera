'use client'

import { Avatar, AvatarGroup } from '@mattymroz/tessera/avatar'
import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Picture } from '@mattymroz/tessera/picture'
import { Progress } from '@mattymroz/tessera/progress'
import { ProgressRing } from '@mattymroz/tessera/progress-ring'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import ArrowUp from 'lucide-react/icons/arrow-up'
import Laptop from 'lucide-react/icons/laptop'
import Monitor from 'lucide-react/icons/monitor'
import Smartphone from 'lucide-react/icons/smartphone'
import Tablet from 'lucide-react/icons/tablet'
import { useState } from 'react'

const WIDTHS = [
  { value: 'phone', label: 'Phone', icon: <Smartphone />, width: 'w-72' },
  { value: 'tablet', label: 'Tablet', icon: <Tablet />, width: 'w-104' },
  { value: 'laptop', label: 'Laptop', icon: <Laptop />, width: 'w-126' },
  { value: 'desktop', label: 'Desktop', icon: <Monitor />, width: 'w-full' },
] as const
const PLACES = [
  { name: 'Library', text: '128 books' },
  { name: 'Notes', text: '42 pages' },
  { name: 'Voices', text: '6 recordings' },
  { name: 'Archive', text: 'Since 2019' },
]
const LAKE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23dcdce1' d='M0 0h480v320H0z'/%3E%3Ccircle cx='332' cy='84' r='30' fill='%23f8f8fa'/%3E%3Cpath fill='%23b9b9c1' d='m0 206 92-88 58 52 74-94 92 104 62-46 102 72v114H0z'/%3E%3Cpath fill='%23f8f8fa' d='m224 76 34 38-18 8-14-10-20 14-12-14z'/%3E%3Cpath fill='%2386868f' d='m0 226 70-40 96 40 88-52 86 52 72-30 68 30v94H0z'/%3E%3Cpath fill='%233c3c43' d='M0 226h480v94H0z'/%3E%3C/svg%3E"
const percent = (value: number) => `${value}%`

function Cards({ name }: { readonly name: string }) {
  return (
    <>
      <BentoItem>
        <Card>
          <Text variant="description">Pages today</Text>
          <Heading level={3}>148</Heading>
          <Text variant="description">12 more than yesterday</Text>
        </Card>
      </BentoItem>
      <BentoItem>
        <Card>
          <Text variant="description">On it now</Text>
          <AvatarGroup aria-label={`Working now, ${name}`}>
            <Avatar alt="Ada Lovelace">AL</Avatar>
            <Avatar alt="Alan Turing">AT</Avatar>
            <Avatar alt="2 more people">+2</Avatar>
          </AvatarGroup>
        </Card>
      </BentoItem>
      <BentoItem wide>
        <Card>
          <div className="flex h-full gap-card">
            <div className="w-26 flex-none">
              <Picture src={LAKE} alt="" ratio="square" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-group">
              <Heading level={4}>Winter, chapter 12</Heading>
              <Text variant="description">38 pages, ready to read</Text>
              <div className="mt-auto">
                <Button variant="solid">Open</Button>
              </div>
            </div>
          </div>
        </Card>
      </BentoItem>
      <BentoItem>
        <Card>
          <Text variant="description">Storage</Text>
          <ProgressRing size="xl" layout="inside" aria-label={`Storage used, ${name}`} value={64} max={100} format={percent} />
        </Card>
      </BentoItem>
      <BentoItem wide>
        <Card>
          <Progress label="Cleaning pages" value={72} max={100} format={percent} />
          <Text variant="description">18 of 25 pages. You can go on working.</Text>
        </Card>
      </BentoItem>
      <BentoItem>
        <Card>
          <Switch defaultChecked>Quiet</Switch>
          <Text variant="description">No messages from 22:00 to 7:00</Text>
        </Card>
      </BentoItem>
      <BentoItem wide>
        <Card>
          <Text variant="description">A word to everyone</Text>
          <Input
            aria-label={`Message to everyone, ${name}`}
            placeholder="Chapter 13 goes out on Friday"
            end={<Button size="sm" variant="solid" aria-label="Send" icon={<ArrowUp />} />}
          />
        </Card>
      </BentoItem>
      <BentoItem>
        <Card>
          <Text variant="description">Find anything</Text>
          <div>
            <Kbd keys={['Ctrl', 'K']} />
          </div>
        </Card>
      </BentoItem>
      <BentoItem>
        <Card>
          <Text variant="description">Next release</Text>
          <Heading level={4}>Friday</Heading>
          <Text variant="description">Chapter 13</Text>
        </Card>
      </BentoItem>
    </>
  )
}

export function Preview() {
  const [device, setDevice] = useState('desktop')
  const width = WIDTHS.find(({ value }) => value === device)?.width
  return (
    <div className="flex w-full flex-col items-center gap-card">
      <ToggleGroup aria-label="Width of the grid" value={device} onValueChange={setDevice}>
        {WIDTHS.map(({ value, label, icon }) => (
          <ToggleGroupItem key={value} value={value} icon={icon}>
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="flex h-120 w-full overflow-x-clip overflow-y-auto">
        <div className={width}>
          <Bento>
            <Cards name="overview" />
          </Bento>
        </div>
      </div>
    </div>
  )
}

function Pair({ sliding, name }: { readonly sliding: 'glide' | 'off'; readonly name: string }) {
  const [room, setRoom] = useState(false)
  return (
    <div className="flex w-full flex-col items-center gap-card">
      <Switch checked={room} onCheckedChange={setRoom}>
        More room
      </Switch>
      <div className="flex h-78 w-full">
        <div className={room ? 'w-full' : 'w-44'}>
          <Bento columns={2} sliding={sliding}>
            {PLACES.slice(0, 2).map((place) => (
              <BentoItem key={place.name}>
                <Card>
                  <Heading level={4}>{place.name}</Heading>
                  <Text variant="description">{`${place.text}, ${name}`}</Text>
                </Card>
              </BentoItem>
            ))}
          </Bento>
        </div>
      </div>
    </div>
  )
}

export function Travel() {
  return <Pair sliding="glide" name="traveling" />
}

export function AtOnce() {
  return <Pair sliding="off" name="at once" />
}

export function DragTheEdge() {
  return (
    <div className="flex h-120 w-full">
      <Splitter variant="line" snap={[]}>
        <SplitterPanel share={1} min={180}>
          <div className="h-full overflow-x-clip overflow-y-auto pr-2">
            <Bento>
              <Cards name="by the edge" />
            </Bento>
          </div>
        </SplitterPanel>
        <SplitterHandle aria-label="Width of the cards" />
        <SplitterPanel share={0} min={1}>
          <span />
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

export function Doors() {
  return (
    <div className="w-full">
      <Bento columns={3}>
        {PLACES.map(({ name, text }, index) => (
          <BentoItem key={name} wide={index % 3 === 0}>
            <Card href={`#${name}`}>
              <CardHeader level={4} title={name} description={text} />
            </Card>
          </BentoItem>
        ))}
      </Bento>
    </div>
  )
}

export function Tall() {
  return (
    <div className="w-full">
      <Bento columns={3}>
        <BentoItem tall>
          <Card>
            <CardHeader level={4} title="Voices" description="Six recordings wait for a listener" />
          </Card>
        </BentoItem>
        <BentoItem wide>
          <Card>
            <CardHeader level={4} title="Library" description="128 books" />
          </Card>
        </BentoItem>
        <BentoItem>
          <Card>
            <CardHeader level={4} title="Notes" description="42 pages" />
          </Card>
        </BentoItem>
        <BentoItem>
          <Card>
            <CardHeader level={4} title="Archive" description="Since 2019" />
          </Card>
        </BentoItem>
      </Bento>
    </div>
  )
}
