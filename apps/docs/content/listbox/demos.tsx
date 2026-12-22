'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Input } from '@mattymroz/tessera/input'
import { Listbox, type ListboxEntry } from '@mattymroz/tessera/listbox'
import { Text } from '@mattymroz/tessera/text'
import Search from 'lucide-react/icons/search'
import { useState } from 'react'

const VOICES: readonly ListboxEntry[] = [
  {
    label: 'English',
    options: [
      { value: 'andrew', label: 'Andrew', trail: 'Warm' },
      { value: 'aria', label: 'Aria', trail: 'Bright' },
      { value: 'ava', label: 'Ava', trail: 'Calm' },
      { value: 'brian', label: 'Brian', trail: 'Deep' },
      { value: 'emma', label: 'Emma', trail: 'Bright' },
      { value: 'jenny', label: 'Jenny, recorded for long audiobooks', trail: 'Calm' },
      { value: 'steffan', label: 'Steffan', trail: 'Deep' },
    ],
  },
  {
    label: 'Japanese',
    options: [
      { value: 'aoi', label: 'Aoi', trail: 'Bright' },
      { value: 'daichi', label: 'Daichi', trail: 'Deep' },
      { value: 'keita', label: 'Keita', trail: 'Warm' },
      { value: 'midori', label: 'Midori', trail: 'Bright' },
      { value: 'nanami', label: 'Nanami', trail: 'Calm' },
      { value: 'shiori', label: 'Shiori', trail: 'Warm' },
    ],
  },
  {
    label: 'Polish',
    options: [
      { value: 'agnieszka', label: 'Agnieszka', trail: 'Warm' },
      { value: 'marek', label: 'Marek', trail: 'Deep' },
      { value: 'zofia', label: 'Zofia', trail: 'Calm' },
    ],
  },
]

const PAGES: readonly ListboxEntry[] = Array.from({ length: 48 }, (_, index) => ({
  value: String(index + 1),
  label: index === 0 ? 'Cover' : `Page ${index + 1}`,
  trail: `${((index * 7) % 13) + 4} bubbles`,
}))

export function Preview() {
  const [pages, setPages] = useState(['3', '4', '5', '8'])
  return (
    <>
      <div className="w-72 max-w-full">
        <Card>
          <CardHeader level={2} title="Voice" action={<Text variant="description">3 languages</Text>} />
          <Listbox aria-label="Voice" options={VOICES} defaultValue="ava" maxHeight={284} />
        </Card>
      </div>
      <div className="w-72 max-w-full">
        <Card>
          <CardHeader level={2} title="Pages" action={<Text variant="description" numeric>{`${pages.length} of ${PAGES.length}`}</Text>} />
          <Listbox aria-label="Pages" multiple options={PAGES} value={pages} onValueChange={setPages} maxHeight={284} />
        </Card>
      </div>
    </>
  )
}

const CHAPTERS: readonly ListboxEntry[] = [
  { value: '12', label: 'The harbour at night', trail: '24' },
  { value: '11', label: 'A letter without a sender', trail: '21' },
  { value: '10', label: 'What the lighthouse keeper heard on the longest night', trail: '28' },
  { value: '9', label: 'Low tide', trail: '19' },
  { value: '8', label: 'Salt and paper', trail: '22' },
  { value: '7', label: 'The second bell', trail: '18' },
  { value: '6', label: 'North wind', trail: '20' },
]

export function Plain() {
  return (
    <div className="w-72 max-w-full">
      <Listbox aria-label="Chapters" multiple options={CHAPTERS} defaultValue={['11', '10', '9']} />
    </div>
  )
}

export function Track() {
  return (
    <div className="w-72 max-w-full">
      <Listbox aria-label="Chapters in a track" variant="track" multiple options={CHAPTERS} defaultValue={['11', '10', '9']} />
    </div>
  )
}

export function Checks() {
  return (
    <div className="w-72 max-w-full">
      <Listbox aria-label="Chapters with checks" mark="check" multiple="toggle" options={CHAPTERS} defaultValue={['11', '10', '9', '6']} />
    </div>
  )
}

const TYPEFACES = [
  'Alegreya', 'Anton', 'Arimo', 'Atkinson Hyperlegible', 'Bangers', 'Barlow', 'Bebas Neue', 'Bitter', 'Cabin', 'Cormorant Garamond', 'Crimson Pro',
  'DM Sans', 'Exo 2', 'Figtree', 'Fira Sans', 'Fraunces', 'IBM Plex Sans', 'Inconsolata', 'Inter', 'Josefin Sans', 'Karla', 'Kosugi Maru', 'Lato', 'Lexend',
  'Literata', 'Lora', 'Manrope', 'Merriweather', 'Montserrat', 'Mulish', 'Noto Sans JP', 'Noto Serif JP', 'Nunito', 'Outfit', 'Oswald', 'Patrick Hand',
  'Playfair Display', 'Poppins', 'Public Sans', 'Quicksand', 'Raleway', 'Roboto', 'Rubik', 'Sora', 'Source Serif 4', 'Spectral', 'Space Grotesk',
  'Work Sans', 'Yusei Magic', 'Zen Maru Gothic',
]

export function Typefaces() {
  const [text, setText] = useState('')
  const [typeface, setTypeface] = useState('Inter')
  const found = TYPEFACES.filter((name) => name.toLowerCase().includes(text.trim().toLowerCase()))
  return (
    <div className="min-h-77 w-72 max-w-full">
      <Card>
        <CardHeader level={3} title="Typeface" action={<Text variant="description">{typeface}</Text>} />
        <Input aria-label="Filter typefaces" placeholder="Filter" start={<Search />} value={text} onChange={(event) => setText(event.target.value)} />
        <Listbox
          aria-label="Typeface"
          options={found.map((name) => ({ value: name, label: name }))}
          value={typeface}
          onValueChange={setTypeface}
          maxHeight={208}
          empty="No typeface has this name"
        />
      </Card>
    </div>
  )
}

const COLUMNS: readonly ListboxEntry[] = [
  { value: 'title', label: 'Title', trail: 'Always', disabled: true },
  { value: 'status', label: 'Status' },
  { value: 'translator', label: 'Translator' },
  { value: 'letterer', label: 'Letterer' },
  { value: 'pages', label: 'Pages' },
  { value: 'changed', label: 'Last change' },
]

export function Columns() {
  const [columns, setColumns] = useState(['title', 'status', 'pages'])
  return (
    <div className="w-60 max-w-full">
      <Card>
        <CardHeader level={3} title="Columns" />
        <Listbox aria-label="Columns" mark="check" multiple="toggle" options={COLUMNS} value={columns} onValueChange={setColumns} />
      </Card>
    </div>
  )
}
