'use client'

import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { TagField } from '@mattymroz/tessera/tag-field'
import Hash from 'lucide-react/icons/hash'

const GENRES = [
  'Adventure',
  'Comedy',
  'Cooking',
  'Drama',
  'Fantasy',
  'Historical',
  'Horror',
  'Mystery',
  'Romance',
  'School life',
  'Science fiction',
  'Slice of life with very little happening',
  'Sports',
  'Supernatural',
  'Thriller',
].map((label) => ({ value: label.toLowerCase().replaceAll(' ', '-'), label }))

const PICKED = ['adventure', 'fantasy', 'school-life', 'mystery']

export function Preview() {
  return (
    <div className="@container w-80 max-w-full">
      <Field>
        <FieldLabel>Genres</FieldLabel>
        <FieldDescription>Readers find the title by them.</FieldDescription>
        <TagField options={GENRES} empty="No such genre" placeholder="Add a genre" removeLabel={(tag) => `Remove ${tag}`} defaultValue={PICKED} />
      </Field>
    </div>
  )
}

export function Inside() {
  return (
    <div className="w-80 max-w-full">
      <TagField aria-label="Genres" options={GENRES} empty="No such genre" removeLabel={(tag) => `Remove ${tag}`} defaultValue={PICKED} />
    </div>
  )
}

export function Line() {
  return (
    <div className="w-80 max-w-full">
      <TagField variant="line" aria-label="Genres" options={GENRES} empty="No such genre" removeLabel={(tag) => `Remove ${tag}`} defaultValue={PICKED} />
    </div>
  )
}

export function Below() {
  return (
    <div className="w-80 max-w-full">
      <TagField
        variant="below"
        aria-label="Genres"
        options={GENRES}
        empty="No such genre"
        placeholder="Add a genre"
        removeLabel={(tag) => `Remove ${tag}`}
        defaultValue={PICKED}
      />
    </div>
  )
}

export function AnyText() {
  return (
    <div className="@container w-80 max-w-full">
      <Field>
        <FieldLabel>Labels of the page</FieldLabel>
        <FieldDescription>Press Enter or type a comma after each one. A pasted list works too.</FieldDescription>
        <TagField start={<Hash />} placeholder="Add" removeLabel={(tag) => `Remove ${tag}`} defaultValue={['cover', 'two people', 'night']} />
      </Field>
    </div>
  )
}

export function AddNew() {
  return (
    <div className="w-80 max-w-full">
      <TagField
        aria-label="Genres"
        options={GENRES}
        empty="No such genre"
        addLabel={(text) => `Add “${text}”`}
        placeholder="Pick one or type a new one"
        removeLabel={(tag) => `Remove ${tag}`}
        defaultValue={['drama']}
      />
    </div>
  )
}

export function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-group">
      <TagField readOnly aria-label="Genres to read" options={GENRES} empty="No such genre" removeLabel={(tag) => `Remove ${tag}`} defaultValue={['drama', 'comedy']} />
      <TagField disabled aria-label="Genres of another title" options={GENRES} empty="No such genre" removeLabel={(tag) => `Remove ${tag}`} defaultValue={['drama', 'comedy']} />
      <TagField aria-invalid aria-label="Missing genres" options={GENRES} empty="No such genre" placeholder="At least one" removeLabel={(tag) => `Remove ${tag}`} />
    </div>
  )
}
