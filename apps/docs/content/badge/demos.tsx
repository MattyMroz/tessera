'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Card } from '@mattymroz/tessera/card'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const SERVICES = [
  { name: 'Checkout', status: 'Live', tone: 'success' },
  { name: 'Search', status: 'Building', tone: 'info' },
  { name: 'Invoices', status: 'Failed', tone: 'danger' },
  { name: 'Archive', status: 'Paused', tone: 'neutral' },
] as const

const FOLDERS = [
  { name: 'Inbox', count: 4 },
  { name: 'Drafts', count: 12 },
  { name: 'Archive', count: 128 },
] as const

export function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-group">
      <Badge size="md">Draft</Badge>
      <Badge size="md" variant="outline">
        Beta
      </Badge>
      <Badge size="md" variant="solid">
        New
      </Badge>
      <Badge size="md" tone="success" dot>
        Live
      </Badge>
      <Badge size="md" tone="danger" dot>
        Failed
      </Badge>
      <Badge size="md" numeric>
        12
      </Badge>
    </div>
  )
}

export function Soft() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-group">
      <Badge size="md">Draft</Badge>
      <Badge size="md" tone="success" dot>
        Live
      </Badge>
      <Badge size="md" tone="danger" dot>
        Failed
      </Badge>
      <Badge size="md" numeric>
        4
      </Badge>
    </div>
  )
}

export function Outline() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-group">
      <Badge size="md" variant="outline">
        Draft
      </Badge>
      <Badge size="md" variant="outline" tone="success" dot>
        Live
      </Badge>
      <Badge size="md" variant="outline" tone="danger" dot>
        Failed
      </Badge>
      <Badge size="md" variant="outline" numeric>
        4
      </Badge>
    </div>
  )
}

export function Solid() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-group">
      <Badge size="md" variant="solid">
        Draft
      </Badge>
      <Badge size="md" variant="solid" tone="success" dot>
        Live
      </Badge>
      <Badge size="md" variant="solid" tone="danger" dot>
        Failed
      </Badge>
      <Badge size="md" variant="solid" numeric>
        4
      </Badge>
    </div>
  )
}

export function Ghost() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-group">
      <Badge size="md" variant="ghost" dot>
        Draft
      </Badge>
      <Badge size="md" variant="ghost" tone="success" dot>
        Live
      </Badge>
      <Badge size="md" variant="ghost" tone="danger" dot>
        Failed
      </Badge>
      <Badge size="md" variant="ghost" numeric>
        4
      </Badge>
    </div>
  )
}

export function Statuses() {
  return (
    <div className="w-full max-w-64">
      <Card>
        <ul className="flex flex-col gap-group">
          {SERVICES.map(({ name, status, tone }) => (
            <li key={name} className="flex items-center justify-between gap-group">
              {name}
              <Badge size="sm" tone={tone} dot>
                {status}
              </Badge>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export function Counts() {
  return FOLDERS.map(({ name, count }) => (
    <span key={name} className="flex items-center gap-inset">
      {name}
      <Badge size="sm" numeric>
        {count}
      </Badge>
    </span>
  ))
}

export function Sizes() {
  return SIZES.map((size) => (
    <Badge key={size} size={size} dot>
      {size}
    </Badge>
  ))
}
