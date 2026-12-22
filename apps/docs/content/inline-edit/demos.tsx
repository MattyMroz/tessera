'use client'

import { Card } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@mattymroz/tessera/menu'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Separator } from '@mattymroz/tessera/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import { Text } from '@mattymroz/tessera/text'
import Ellipsis from 'lucide-react/icons/ellipsis'
import { Fragment, useState } from 'react'

const FILES = [
  { id: 'a', name: 'harbour-at-night.psd', size: '48 MB' },
  { id: 'b', name: 'low-tide-final-2.psd', size: '31 MB' },
  { id: 'c', name: 'what-the-lighthouse-keeper-heard-on-the-longest-night.psd', size: '112 MB' },
  { id: 'd', name: 'cover.png', size: '4 MB' },
]
const FACTS = [
  { label: 'Author', value: 'Anna Nowak', placeholder: 'Nobody yet' },
  { label: 'Editor', value: '', placeholder: 'Nobody yet' },
  { label: 'Series', value: 'The lighthouse', placeholder: 'No series' },
]

export function Preview() {
  return (
    <div className="w-96 max-w-full">
      <Card>
        <Heading level={2} variant="screen-title">
          <InlineEdit aria-label="Title" placeholder="A title" required defaultValue="Low tide" />
        </Heading>
        <Text as="div">
          <InlineEdit
            multiline
            aria-label="Description"
            placeholder="What is it about?"
            defaultValue="A lighthouse keeper finds a letter without a sender and waits for the sea to give back the rest of it."
          />
        </Text>
        <Separator />
        <div className="grid auto-rows-[1.25rem] grid-cols-[auto_1fr] items-baseline gap-x-card gap-y-inset">
          {FACTS.map(({ label, value, placeholder }) => (
            <Fragment key={label}>
              <Text variant="description">{label}</Text>
              <div className="flex min-w-0 justify-end">
                <InlineEdit align="end" aria-label={label} placeholder={placeholder} defaultValue={value} />
              </div>
            </Fragment>
          ))}
          <Text variant="description">Pages</Text>
          <div className="flex justify-end">
            <NumberField variant="inline" aria-label="Pages" min={1} defaultValue={24} />
          </div>
        </div>
      </Card>
    </div>
  )
}

export function Plain() {
  return (
    <Heading level={3}>
      <InlineEdit aria-label="Title" placeholder="A title" required defaultValue="The harbour at night" />
    </Heading>
  )
}

export function WithButtons() {
  return (
    <Heading level={3}>
      <InlineEdit variant="buttons" labels={{ edit: 'Rename', save: 'Save', cancel: 'Cancel' }} aria-label="Title" placeholder="A title" required defaultValue="The harbour at night" />
    </Heading>
  )
}

export function DoubleClick() {
  return (
    <Heading level={3}>
      <InlineEdit trigger="double-click" aria-label="Title" placeholder="A title" required defaultValue="The harbour at night" />
    </Heading>
  )
}

export function Files() {
  const [files, setFiles] = useState(FILES)
  const [renamed, setRenamed] = useState<string | null>(null)
  const rename = (id: string, name: string) => setFiles(files.map((file) => (file.id === id ? { ...file, name } : file)))
  return (
    <Table aria-label="Files">
      <TableHead>
        <TableRow>
          <TableHeader>Name</TableHeader>
          <TableHeader numeric>Size</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {files.map(({ id, name, size }) => (
          <TableRow key={id}>
            <TableCell>
              <InlineEdit
                trigger="double-click"
                fileName
                required
                aria-label="File name"
                placeholder="A name"
                value={name}
                onValueChange={(next) => rename(id, next)}
                editing={renamed === id}
                onEditingChange={(editing) => setRenamed(editing ? id : null)}
              />
            </TableCell>
            <TableCell numeric>
              <span className="inline-flex items-center gap-group whitespace-nowrap">
                {size}
                <Menu>
                  <MenuTrigger size="sm" icon={<Ellipsis />} aria-label={`More for ${name}`} />
                  <MenuContent>
                    <MenuItem onClick={() => setRenamed(id)}>Rename</MenuItem>
                    <MenuItem>Duplicate</MenuItem>
                    <MenuSeparator />
                    <MenuItem tone="danger">Delete</MenuItem>
                  </MenuContent>
                </Menu>
              </span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function Note() {
  return (
    <div className="w-80 max-w-full">
      <Text as="div" variant="description">
        <InlineEdit
          multiline
          aria-label="Note"
          placeholder="Add a note"
          defaultValue={'Check the lettering on page 12.\nThe sound of the waves should not cover the lamp.'}
        />
      </Text>
    </div>
  )
}

export function InSentence() {
  const [name, setName] = useState('Anna')
  return (
    <Text as="p">
      {'Good evening, '}
      <InlineEdit aria-label="Your name" placeholder="your name" value={name} onValueChange={setName} />
      {name === '' ? ' – what should we call you?' : ', your lamp is lit.'}
    </Text>
  )
}
