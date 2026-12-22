'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@mattymroz/tessera/menu'
import { Switch } from '@mattymroz/tessera/switch'
import ArrowRight from 'lucide-react/icons/arrow-right'
import Bell from 'lucide-react/icons/bell'
import Ellipsis from 'lucide-react/icons/ellipsis'
import HardDrive from 'lucide-react/icons/hard-drive'
import Languages from 'lucide-react/icons/languages'
import MoonStar from 'lucide-react/icons/moon-star'
import ShieldCheck from 'lucide-react/icons/shield-check'
import { useState, type ReactNode } from 'react'

const STILL_HERE = '#top'

function Cover({ horizon }: { readonly horizon: number }) {
  return (
    <svg viewBox="0 0 36 36" className="size-full" aria-hidden="true">
      <path fill="currentColor" opacity="0.14" d="M0 0h36v36H0z" />
      <circle fill="currentColor" opacity="0.3" cx={horizon} cy="13" r="6" />
      <path fill="currentColor" opacity="0.5" d={`M0 ${horizon}l12-6 10 7 14-9v18H0z`} />
    </svg>
  )
}

const CHAPTERS = [
  { name: 'The harbour at night', about: 'Chapter 12, 24 pages', horizon: 25, badge: <Badge>New</Badge>, trail: 'Today' },
  { name: 'A letter without a sender', about: 'Chapter 11, 21 pages', horizon: 22, badge: null, trail: 'Yesterday' },
  { name: 'What the lighthouse keeper heard on the longest night of the year', about: 'Chapter 10, 28 pages', horizon: 27, badge: null, trail: '14 Dec' },
  { name: 'Low tide', about: 'Chapter 9, 19 pages', horizon: 20, badge: null, trail: '7 Dec' },
] as const

function Narrow({ children }: { readonly children: ReactNode }) {
  return <div className="w-96 max-w-full">{children}</div>
}

export function Preview() {
  return (
    <Narrow>
      <Card>
        <CardHeader level={2} title="Chapters" action={<Button variant="soft">Add</Button>} />
        <ItemList aria-label="Chapters">
          {CHAPTERS.map(({ name, about, horizon, badge, trail }) => (
            <Item
              key={name}
              href={STILL_HERE}
              media={<Cover horizon={horizon} />}
              title={name}
              description={about}
              badge={badge}
              trail={trail}
              actions={
                <Menu>
                  <MenuTrigger icon={<Ellipsis />} aria-label={`More for ${name}`} />
                  <MenuContent>
                    <MenuItem>Rename</MenuItem>
                    <MenuItem>Duplicate</MenuItem>
                    <MenuSeparator />
                    <MenuItem tone="danger">Delete</MenuItem>
                  </MenuContent>
                </Menu>
              }
            />
          ))}
        </ItemList>
      </Card>
    </Narrow>
  )
}

const PEOPLE = [
  { name: 'Ada Lovelace', role: 'Translator', left: '8 pages', initials: 'AL' },
  { name: 'Alan Turing', role: 'Letterer', left: '14 pages', initials: 'AT' },
  { name: 'Grace Hopper', role: 'Proofreader', left: 'Done', initials: 'GH' },
] as const

function People({ variant }: { readonly variant: 'plain' | 'tiles' }) {
  return (
    <ItemList variant={variant} aria-label="People">
      {PEOPLE.map(({ name, role, left, initials }) => (
        <Item
          key={name}
          href={STILL_HERE}
          media={
            <Avatar size="xl" alt="">
              {initials}
            </Avatar>
          }
          title={name}
          description={role}
          trail={left}
        />
      ))}
    </ItemList>
  )
}

export function Plain() {
  return (
    <div className="w-72 max-w-full">
      <People variant="plain" />
    </div>
  )
}

export function Tiles() {
  return (
    <div className="w-72 max-w-full">
      <People variant="tiles" />
    </div>
  )
}

export function Settings() {
  return (
    <Narrow>
      <ItemList variant="tiles" aria-label="Notifications">
        <Item icon={<Bell />} title="New chapters" description="A message when a series you follow gets a chapter." actions={<Switch aria-label="New chapters" defaultChecked />} />
        <Item icon={<MoonStar />} title="Quiet hours" description="Nothing between 22:00 and 7:00." actions={<Switch aria-label="Quiet hours" />} />
        <Item icon={<ShieldCheck />} title="Sign-in alerts" actions={<Switch aria-label="Sign-in alerts" defaultChecked />} />
      </ItemList>
    </Narrow>
  )
}

const STORES = [
  { id: 'drive', icon: <HardDrive />, title: 'This computer', description: '214 GB free' },
  { id: 'server', icon: <Languages />, title: 'Studio server', description: 'Shared with 6 people' },
] as const

export function Chosen() {
  const [place, setPlace] = useState<string>('drive')
  return (
    <Narrow>
      <ItemList aria-label="Where to save">
        {STORES.map(({ id, ...store }) => (
          <Item key={id} {...store} current={place === id} onClick={() => setPlace(id)} />
        ))}
      </ItemList>
    </Narrow>
  )
}

export function Alone() {
  return (
    <Narrow>
      <Item href={STILL_HERE} media={<Cover horizon={23} />} title="Next: Low tide" description="Chapter 13, 19 pages" actions={<Button variant="solid" icon={<ArrowRight />} aria-label="Read" />} />
    </Narrow>
  )
}
