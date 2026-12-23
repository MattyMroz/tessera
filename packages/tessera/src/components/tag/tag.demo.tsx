'use client'

import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Tag } from '@mattymroz/tessera/tag'
import Hash from 'lucide-react/icons/hash'
import { useState } from 'react'

const TAGS = ['Fantasy', 'School', 'Trains'] as const

function ignore(): void {}

export function Preview() {
  const [tags, setTags] = useState<readonly string[]>(TAGS)
  return (
    <Group>
      {tags.map((tag) => (
        <Tag key={tag} removeLabel={`Remove ${tag}`} onRemove={() => setTags((all) => all.filter((one) => one !== tag))}>
          {tag}
        </Tag>
      ))}
      {tags.length < TAGS.length && (
        <Button variant="ghost" onClick={() => setTags(TAGS)}>
          Bring back
        </Button>
      )}
    </Group>
  )
}

export function InRow() {
  return (
    <Tag removeLabel="Remove Fantasy" onRemove={ignore}>
      Fantasy
    </Tag>
  )
}

export function Extremes() {
  return (
    <Group>
      <Tag icon={<Hash />} removeLabel="Remove with an icon" onRemove={ignore}>
        With an icon
      </Tag>
      <Tag removeLabel="Remove off" onRemove={ignore} disabled>
        Off
      </Tag>
      <Tag removeLabel="Remove long" onRemove={ignore}>
        A tag that somebody wrote as a whole sentence, with more words than a tag can hold, and then one more
      </Tag>
    </Group>
  )
}
