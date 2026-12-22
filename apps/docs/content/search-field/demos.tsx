'use client'

import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { EmptyState } from '@mattymroz/tessera/empty-state'
import { Heading } from '@mattymroz/tessera/heading'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { SearchField } from '@mattymroz/tessera/search-field'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@mattymroz/tessera/select'
import { Text } from '@mattymroz/tessera/text'
import SearchX from 'lucide-react/icons/search-x'
import { useEffect, useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const SCOPES = { all: 'Everywhere', titles: 'Titles', notes: 'Notes' }
const ANSWER_TIME = 700
const SHOWN = 3
const CITIES = [
  { name: 'Amsterdam', country: 'Netherlands' },
  { name: 'Athens', country: 'Greece' },
  { name: 'Barcelona', country: 'Spain' },
  { name: 'Bergen', country: 'Norway' },
  { name: 'Berlin', country: 'Germany' },
  { name: 'Bologna', country: 'Italy' },
  { name: 'Bratislava', country: 'Slovakia' },
  { name: 'Brno', country: 'Czechia' },
  { name: 'Copenhagen', country: 'Denmark' },
  { name: 'Dublin', country: 'Ireland' },
  { name: 'Edinburgh', country: 'Scotland' },
  { name: 'Florence', country: 'Italy' },
  { name: 'Gdańsk', country: 'Poland' },
  { name: 'Geneva', country: 'Switzerland' },
  { name: 'Helsinki', country: 'Finland' },
  { name: 'Istanbul', country: 'Turkey' },
  { name: 'Kraków', country: 'Poland' },
  { name: 'Lisbon', country: 'Portugal' },
  { name: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch', country: 'Wales' },
  { name: 'Lyon', country: 'France' },
  { name: 'Milan', country: 'Italy' },
  { name: 'Oslo', country: 'Norway' },
  { name: 'Porto', country: 'Portugal' },
  { name: 'Prague', country: 'Czechia' },
  { name: 'Reykjavík', country: 'Iceland' },
  { name: 'Rotterdam', country: 'Netherlands' },
  { name: 'Seville', country: 'Spain' },
  { name: 'Stockholm', country: 'Sweden' },
  { name: 'Tallinn', country: 'Estonia' },
  { name: 'Vienna', country: 'Austria' },
  { name: 'Vilnius', country: 'Lithuania' },
  { name: 'Warsaw', country: 'Poland' },
]

function plain(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
}

function citiesLike(query: string) {
  return CITIES.filter(({ name, country }) => plain(`${name} ${country}`).includes(plain(query)))
}

export function Preview() {
  const [query, setQuery] = useState('')
  const found = citiesLike(query)
  return (
    <div className="w-80 max-w-full">
      <Card>
        <CardHeader level={2} title="Cities" action={<Text variant="description" role="status" numeric>{`${found.length} of ${CITIES.length}`}</Text>} />
        <SearchField aria-label="Find a city" placeholder="City or country" clearLabel="Clear the search" shortcut="/" value={query} onValueChange={setQuery} />
        <div className="-mx-3 grid h-64 grid-rows-1">
          {found.length > 0 ? (
            <ScrollArea aria-label="Cities">
              <ItemList aria-label="Cities">
                {found.map(({ name, country }) => (
                  <Item key={name} title={name} trail={country} onClick={() => setQuery(name)} />
                ))}
              </ItemList>
            </ScrollArea>
          ) : (
            <EmptyState level={3} icon={<SearchX />} title="No such city" description="Check the spelling, or press Escape to see all of them." />
          )}
        </div>
      </Card>
    </div>
  )
}

export function Shortcut() {
  return (
    <div className="grid w-full max-w-64">
      <SearchField aria-label="Search the library" placeholder="Search the library" clearLabel="Clear the search" shortcut="s" />
    </div>
  )
}

export function OnDemand() {
  const [asked, setAsked] = useState('')
  return (
    <div className="flex w-full max-w-64 flex-col gap-group">
      <SearchField variant="button" aria-label="Search the archive" placeholder="Search the archive" clearLabel="Clear the search" searchLabel="Search" onSearch={setAsked} />
      <Text variant="description">{asked ? `Results for ${asked}` : 'Nothing asked yet'}</Text>
    </div>
  )
}

export function Compact() {
  return (
    <div className="flex w-full max-w-72 items-center gap-card">
      <Heading level={4}>Library</Heading>
      <div className="flex-1">
        <SearchField variant="icon" aria-label="Search the library" placeholder="Search" clearLabel="Clear the search" />
      </div>
    </div>
  )
}

export function Remote() {
  const [query, setQuery] = useState('po')
  const [answered, setAnswered] = useState('po')

  useEffect(() => {
    const answer = setTimeout(() => setAnswered(query), ANSWER_TIME)
    return () => clearTimeout(answer)
  }, [query])

  return (
    <div className="flex h-48 w-72 flex-col gap-group">
      <div className="grid">
        <SearchField
          aria-label="Find a city on the server"
          placeholder="City or country"
          clearLabel="Clear the search"
          value={query}
          onValueChange={setQuery}
          loading={query === answered ? undefined : 'Searching'}
        />
      </div>
      <ItemList aria-label="Cities from the server">
        {citiesLike(answered)
          .slice(0, SHOWN)
          .map(({ name, country }) => (
            <Item key={name} title={name} trail={country} onClick={() => setQuery(name)} />
          ))}
      </ItemList>
    </div>
  )
}

export function Scope() {
  return (
    <div className="flex w-full max-w-96">
      <ButtonGroup aria-label="Search">
        <Select defaultValue="all">
          <SelectTrigger variant="soft" aria-label="Where to look" placeholder="Where" labels={SCOPES} />
          <SelectContent>
            {Object.entries(SCOPES).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <SearchField aria-label="What to look for" placeholder="Search" clearLabel="Clear the search" defaultValue="harbour" />
      </ButtonGroup>
    </div>
  )
}

export function States() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-group">
      <SearchField aria-label="Empty" placeholder="Search" clearLabel="Clear the search" />
      <SearchField aria-label="With a text" defaultValue="chapter 12" clearLabel="Clear the search" />
      <SearchField aria-label="Searching" defaultValue="chapter 12" clearLabel="Clear the search" loading="Searching" />
      <SearchField aria-label="Off" defaultValue="chapter 12" clearLabel="Clear the search" disabled />
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-group">
      {SIZES.map((size) => (
        <SearchField key={size} size={size} aria-label={`Search, ${size}`} defaultValue={size} clearLabel="Clear the search" />
      ))}
    </div>
  )
}
