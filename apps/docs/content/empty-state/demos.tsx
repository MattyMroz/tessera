'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { EmptyState } from '@mattymroz/tessera/empty-state'
import { Input } from '@mattymroz/tessera/input'
import BookOpen from 'lucide-react/icons/book-open'
import Inbox from 'lucide-react/icons/inbox'
import SearchX from 'lucide-react/icons/search-x'
import Search from 'lucide-react/icons/search'
import { useState } from 'react'

export function Preview() {
  return (
    <EmptyState
      icon={<BookOpen />}
      title="No chapters yet"
      level={2}
      description="Add the first chapter, or import a folder with pages. The order follows the file names."
      actions={
        <>
          <Button variant="solid">Add chapter</Button>
          <Button variant="soft">Import a folder</Button>
        </>
      }
    />
  )
}

export function Tile() {
  return (
    <EmptyState
      icon={<BookOpen />}
      title="No chapters yet"
      level={3}
      description="Add the first chapter, or import a folder with pages."
      actions={<Button variant="solid">Add chapter</Button>}
    />
  )
}

export function Plain() {
  return (
    <EmptyState
      variant="plain"
      icon={<BookOpen />}
      title="No chapters yet"
      level={3}
      description="Add the first chapter, or import a folder with pages."
      actions={<Button variant="solid">Add chapter</Button>}
    />
  )
}

export function TextOnly() {
  return (
    <EmptyState
      title="No chapters yet"
      level={3}
      description="Add the first chapter, or import a folder with pages."
      actions={<Button variant="solid">Add chapter</Button>}
    />
  )
}

export function NoResults() {
  const [query, setQuery] = useState('kanji')
  return (
    <div className="w-full max-w-80">
      <Card>
        <Input aria-label="Find a chapter" start={<Search />} value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
        <EmptyState
          icon={<SearchX />}
          title={query === '' ? 'Type to search' : `Nothing for “${query}”`}
          level={3}
          description="Check the spelling, or search by the number of the chapter."
          actions={
            <Button variant="soft" disabled={query === ''} onClick={() => setQuery('')}>
              Clear the search
            </Button>
          }
        />
      </Card>
    </div>
  )
}

export function AllDone() {
  return (
    <div className="w-full max-w-80">
      <Card>
        <EmptyState variant="plain" icon={<Inbox />} title="All done" level={3} description="Every page of this volume is translated and checked." />
      </Card>
    </div>
  )
}
