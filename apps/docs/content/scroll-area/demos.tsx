'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const ACTIVITY = [
  { text: 'Emma approved the cover', time: '2m' },
  { text: 'Marcus merged two drafts', time: '9m' },
  { text: 'Chloe shared the budget', time: '21m' },
  { text: 'Daniel moved the review', time: '38m' },
  { text: 'Sofia left four comments', time: '1h' },
  { text: 'Emma renamed the project', time: '2h' },
  { text: 'Marcus added three photos', time: '3h' },
  { text: 'Chloe invited two people', time: '5h' },
  { text: 'Daniel closed the old thread', time: '8h' },
  { text: 'Sofia created the project', time: '1d' },
]
const CITIES = ['Amsterdam', 'Barcelona', 'Copenhagen', 'Dublin', 'Edinburgh', 'Florence', 'Geneva', 'Helsinki', 'Istanbul', 'Krakow', 'Lisbon', 'Madrid', 'Naples', 'Oslo']
const PAGES = [
  { label: 'Work', pages: ['Projects', 'Drafts', 'Calendar', 'Archive'] },
  { label: 'Team', pages: ['Members', 'Roles', 'Invitations'] },
  { label: 'Account', pages: ['Profile', 'Billing', 'Shortcuts', 'Security'] },
]
const TAGS = ['Everything', 'Photos', 'Contracts', 'Invoices', 'Recordings', 'Drawings', 'Letters', 'Spreadsheets']
const FACTORS = Array.from({ length: 20 }, (_, index) => index + 1)

export function Preview() {
  const [page, setPage] = useState('Projects')
  return (
    <>
      <div className="flex max-h-60 w-52">
        <ScrollArea aria-label="Pages">
          <div className="px-3">
            <Nav aria-label="Pages of the app">
              {PAGES.map(({ label, pages }) => (
                <NavGroup key={label} label={label}>
                  {pages.map((name) => (
                    <NavItem key={name} href={`#${name}`} current={page === name} onClick={() => setPage(name)}>
                      {name}
                    </NavItem>
                  ))}
                </NavGroup>
              ))}
            </Nav>
          </div>
        </ScrollArea>
      </div>
      <div className="w-72">
        <Card>
          <CardHeader level={3} title="Activity" />
          <ScrollArea aria-label="Activity" maxHeight={172}>
            <ul className="flex flex-col gap-group">
              {ACTIVITY.map(({ text, time }) => (
                <li key={text} className="flex items-baseline justify-between gap-group whitespace-nowrap">
                  {text}
                  <Text variant="description">{time}</Text>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </Card>
      </div>
    </>
  )
}

export function Thin() {
  return (
    <Card>
      <ScrollArea aria-label="Cities with a thin bar" maxHeight={160}>
        <ul className="flex w-48 flex-col gap-group">
          {CITIES.map((city) => (
            <li key={city}>{city}</li>
          ))}
        </ul>
      </ScrollArea>
    </Card>
  )
}

export function Grow() {
  return (
    <Card>
      <ScrollArea bar="grow" aria-label="Cities with a bar that grows" maxHeight={160}>
        <ul className="flex w-48 flex-col gap-group">
          {CITIES.map((city) => (
            <li key={city}>{city}</li>
          ))}
        </ul>
      </ScrollArea>
    </Card>
  )
}

export function Always() {
  return (
    <Card>
      <ScrollArea bar="always" aria-label="Cities with a bar that stays" maxHeight={160}>
        <ul className="flex w-48 flex-col gap-group">
          {CITIES.map((city) => (
            <li key={city}>{city}</li>
          ))}
        </ul>
      </ScrollArea>
    </Card>
  )
}

export function SideColumn() {
  const [page, setPage] = useState('Projects')
  return (
    <div className="flex h-52 w-52">
      <ScrollArea aria-label="Side column">
        <div className="px-3">
          <Nav aria-label="Pages in the side column">
            {PAGES.map(({ label, pages }) => (
              <NavGroup key={label} label={label}>
                {pages.map((name) => (
                  <NavItem key={name} href={`#${name}`} current={page === name} onClick={() => setPage(name)}>
                    {name}
                  </NavItem>
                ))}
              </NavGroup>
            ))}
          </Nav>
        </div>
      </ScrollArea>
    </div>
  )
}

export function Strip() {
  return (
    <div className="w-full max-w-80">
      <ScrollArea orientation="horizontal" aria-label="Kinds of files">
        <div className="flex gap-inset pb-3">
          {TAGS.map((tag) => (
            <Button key={tag} variant="soft">
              {tag}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

export function BothWays() {
  return (
    <div className="w-full max-w-80">
      <Card>
        <ScrollArea orientation="both" aria-label="Multiplication table" maxHeight={200}>
          <div className="grid grid-cols-[repeat(20,2rem)] gap-group text-right">
            {FACTORS.map((row) =>
              FACTORS.map((column) => (
                <Text key={`${row}×${column}`} numeric>
                  {row * column}
                </Text>
              )),
            )}
          </div>
        </ScrollArea>
      </Card>
    </div>
  )
}
