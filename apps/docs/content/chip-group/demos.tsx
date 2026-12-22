'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { ChipGroup, type ChipOption } from '@mattymroz/tessera/chip-group'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Text } from '@mattymroz/tessera/text'
import Ban from 'lucide-react/icons/ban'
import CircleCheck from 'lucide-react/icons/circle-check'
import CircleDashed from 'lucide-react/icons/circle-dashed'
import Eye from 'lucide-react/icons/eye'
import Languages from 'lucide-react/icons/languages'
import { useState } from 'react'

const GENRES: readonly ChipOption[] = [
  { value: 'action', label: 'Action' },
  { value: 'comedy', label: 'Comedy' },
  { value: 'drama', label: 'Drama' },
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'mystery', label: 'Mystery' },
  { value: 'romance', label: 'Romance' },
  { value: 'sci-fi', label: 'Science fiction' },
  { value: 'slice', label: 'Slice of life' },
  { value: 'sports', label: 'Sports' },
  { value: 'history', label: 'History' },
  { value: 'horror', label: 'Horror' },
  { value: 'cooking', label: 'Cooking' },
]

const SERIES = [
  { title: 'Harbour Lights', about: 'Mystery, drama', genres: ['mystery', 'drama'] },
  { title: 'Second Wind', about: 'Sports, drama', genres: ['sports', 'drama'] },
  { title: 'The Clockwork Orchard', about: 'Fantasy, romance', genres: ['fantasy', 'romance'] },
  { title: 'Orbit Diner', about: 'Science fiction, cooking', genres: ['sci-fi', 'cooking'] },
  { title: 'Paper Lanterns', about: 'Slice of life, romance', genres: ['slice', 'romance'] },
  { title: 'Iron Tide', about: 'Action, history', genres: ['action', 'history'] },
  { title: 'Nine Quiet Rooms', about: 'Horror, mystery', genres: ['horror', 'mystery'] },
  { title: 'Rice and Rain', about: 'Cooking, slice of life', genres: ['cooking', 'slice'] },
  { title: 'Signal Lost', about: 'Science fiction, horror', genres: ['sci-fi', 'horror'] },
  { title: 'Fools of the Court', about: 'Comedy, history', genres: ['comedy', 'history'] },
  { title: 'Left Foot, Right Foot', about: 'Sports, comedy', genres: ['sports', 'comedy'] },
  { title: 'Ash and Embers', about: 'Action, fantasy', genres: ['action', 'fantasy'] },
]

export function Preview() {
  const [genres, setGenres] = useState<readonly string[]>(['mystery', 'cooking'])
  const found = SERIES.filter((series) => genres.length === 0 || series.genres.some((genre) => genres.includes(genre)))
  return (
    <div className="w-96 max-w-full">
      <Card>
        <CardHeader level={2} title="Library" action={<Text variant="description" numeric>{`${found.length} of ${SERIES.length}`}</Text>} />
        <ChipGroup aria-label="Genres" options={GENRES} value={genres} onValueChange={setGenres} max={6} moreLabel={(hidden) => `${hidden} more`} lessLabel="Show less" />
        <div className="-mx-3 flex h-58">
          <ScrollArea aria-label="Series">
            <ItemList aria-label="Series">
              {found.map(({ title, about }) => (
                <Item key={title} href="#library" title={title} description={about} />
              ))}
            </ItemList>
          </ScrollArea>
        </div>
      </Card>
    </div>
  )
}

export function Filled() {
  return (
    <div className="w-80 max-w-full">
      <ChipGroup aria-label="Filled genres" options={GENRES} defaultValue={['comedy', 'mystery', 'slice']} max={7} moreLabel={(hidden) => `${hidden} more`} lessLabel="Show less" />
    </div>
  )
}

export function Checks() {
  return (
    <div className="w-80 max-w-full">
      <ChipGroup
        variant="check"
        aria-label="Genres with checks"
        options={GENRES}
        defaultValue={['comedy', 'mystery', 'slice']}
        max={7}
        moreLabel={(hidden) => `${hidden} more`}
        lessLabel="Show less"
      />
    </div>
  )
}

export function OneLine() {
  return (
    <div className="w-80 max-w-full">
      <ChipGroup layout="line" aria-label="Genres in one line" options={GENRES} defaultValue={['comedy', 'mystery', 'slice']} />
    </div>
  )
}

const STATES: readonly ChipOption[] = [
  { value: 'waiting', label: 'Waiting', icon: <CircleDashed />, trail: 12 },
  { value: 'translation', label: 'In translation', icon: <Languages />, trail: 5 },
  { value: 'review', label: 'In review', icon: <Eye />, trail: 3 },
  { value: 'done', label: 'Done', icon: <CircleCheck />, trail: 48 },
  { value: 'blocked', label: 'Blocked', icon: <Ban />, trail: 0, disabled: true },
]

export function Counts() {
  return (
    <div className="flex w-96 max-w-full flex-col gap-card">
      <ChipGroup aria-label="State" options={STATES} defaultValue={['review']} />
      <ChipGroup aria-label="State with checks" variant="check" options={STATES} defaultValue={['translation', 'review']} />
    </div>
  )
}

export function Clear() {
  const [genres, setGenres] = useState<string[]>(['drama', 'fantasy'])
  return (
    <div className="flex w-96 max-w-full flex-col gap-group">
      <div className="flex items-center justify-between gap-group">
        <Text variant="label">{genres.length === 0 ? 'Every genre' : `Genres: ${genres.length}`}</Text>
        <Button size="md" variant="soft" disabled={genres.length === 0} onClick={() => setGenres([])}>
          Clear
        </Button>
      </div>
      <ChipGroup size="md" aria-label="Small genres" options={GENRES} value={genres} onValueChange={setGenres} />
    </div>
  )
}
