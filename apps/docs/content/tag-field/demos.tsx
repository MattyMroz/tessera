'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Dropzone } from '@mattymroz/tessera/dropzone'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { TagField, type TagNews } from '@mattymroz/tessera/tag-field'
import Hash from 'lucide-react/icons/hash'
import { useState } from 'react'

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

const changed = (tags: string, news: TagNews) => `${tags} ${news === 'repeated' ? 'is already there' : news}`

export function Preview() {
  return (
    <div className="@container w-80 max-w-full">
      <Field>
        <FieldLabel>Genres</FieldLabel>
        <FieldDescription>Readers find the title by them.</FieldDescription>
        <TagField options={GENRES} empty="No such genre" placeholder="Add a genre" removeLabel={(tag) => `Remove ${tag}`} changeLabel={changed} defaultValue={PICKED} />
      </Field>
    </div>
  )
}

export function Inside() {
  return (
    <div className="w-80 max-w-full">
      <TagField aria-label="Genres" options={GENRES} empty="No such genre" removeLabel={(tag) => `Remove ${tag}`} changeLabel={changed} defaultValue={PICKED} />
    </div>
  )
}

export function Line() {
  return (
    <div className="w-80 max-w-full">
      <TagField variant="line" aria-label="Genres" options={GENRES} empty="No such genre" removeLabel={(tag) => `Remove ${tag}`} changeLabel={changed} defaultValue={PICKED} />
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
        changeLabel={changed}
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
        <TagField start={<Hash />} placeholder="Add" removeLabel={(tag) => `Remove ${tag}`} changeLabel={changed} defaultValue={['cover', 'two people', 'night']} />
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
        changeLabel={changed}
        defaultValue={['drama']}
      />
    </div>
  )
}

export function WithFiles() {
  const [cover, setCover] = useState<File>()
  return (
    <div className="w-96 max-w-full">
      <Card>
        <CardHeader level={3} title="New title" />
        <div className="@container flex flex-col gap-card">
          <Dropzone
            variant="row"
            title={cover ? 'Drop another cover here' : 'Drop the cover here'}
            description={cover?.name ?? 'PNG or JPG'}
            browseLabel="Choose"
            dropLabel={(_, fits) => (fits ? 'Release to use it' : 'Only a picture fits here')}
            addedLabel={() => 'The cover is added'}
            rejectionLabel={([first]) => `${first?.name ?? ''} is not a picture`}
            accept="image/png,image/jpeg"
            maxFiles={1}
            onFiles={([file]) => setCover(file)}
          />
          <Field>
            <FieldLabel>Genres</FieldLabel>
            <TagField options={GENRES} empty="No such genre" placeholder="Add a genre" removeLabel={(tag) => `Remove ${tag}`} changeLabel={changed} defaultValue={['drama']} />
          </Field>
        </div>
        <CardActions>
          <Button variant="solid">Create</Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-group">
      <TagField readOnly aria-label="Genres to read" options={GENRES} empty="No such genre" removeLabel={(tag) => `Remove ${tag}`} changeLabel={changed} defaultValue={['drama', 'comedy']} />
      <TagField disabled aria-label="Genres of another title" options={GENRES} empty="No such genre" removeLabel={(tag) => `Remove ${tag}`} changeLabel={changed} defaultValue={['drama', 'comedy']} />
      <TagField aria-invalid aria-label="Missing genres" options={GENRES} empty="No such genre" placeholder="At least one" removeLabel={(tag) => `Remove ${tag}`} changeLabel={changed} />
    </div>
  )
}
