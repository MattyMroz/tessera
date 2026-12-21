'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Tree } from '@mattymroz/tessera/tree'
import Eye from 'lucide-react/icons/eye'
import EyeOff from 'lucide-react/icons/eye-off'
import FileText from 'lucide-react/icons/file-text'
import Folder from 'lucide-react/icons/folder'
import FolderOpen from 'lucide-react/icons/folder-open'
import Group from 'lucide-react/icons/group'
import Image from 'lucide-react/icons/image'
import Type from 'lucide-react/icons/type'
import { useState } from 'react'

const FOLDERS = [
  {
    id: 'brand',
    label: 'Brand',
    trail: 24,
    icon: <Folder />,
    openIcon: <FolderOpen />,
    children: [
      { id: 'logo', label: 'Logo', trail: 6, icon: <Folder /> },
      {
        id: 'photos',
        label: 'Photos',
        trail: 12,
        icon: <Folder />,
        openIcon: <FolderOpen />,
        children: [
          { id: 'portraits', label: 'Portraits', trail: 5, icon: <Folder /> },
          { id: 'products', label: 'Products', trail: 7, icon: <Folder /> },
        ],
      },
      { id: 'guidelines', label: 'Guidelines', trail: 6, icon: <Folder /> },
    ],
  },
  {
    id: 'campaigns',
    label: 'Campaigns',
    trail: 9,
    icon: <Folder />,
    openIcon: <FolderOpen />,
    children: [
      { id: 'spring', label: 'Spring sale', trail: 4, icon: <Folder /> },
      { id: 'newsletter', label: 'Newsletter', trail: 5, icon: <Folder /> },
    ],
  },
  { id: 'archive', label: 'Archive', trail: 31, icon: <Folder /> },
]

const REPORTS = [
  { id: 'overview', label: 'Overview' },
  {
    id: 'sales',
    label: 'Sales',
    children: [
      { id: 'forecast', label: 'Forecast' },
      { id: 'revenue', label: 'Revenue by month' },
      { id: 'cycle', label: 'Sales cycle' },
    ],
  },
  { id: 'customers', label: 'Customers', children: [{ id: 'churn', label: 'Churn' }] },
]

const INBOXES = [
  {
    id: 'inbox',
    label: 'Inbox',
    trail: <Badge numeric size="sm">12</Badge>,
    children: [
      { id: 'clients', label: 'Clients', trail: <Badge numeric size="sm">9</Badge> },
      { id: 'invoices', label: 'Invoices', trail: <Badge numeric size="sm">3</Badge> },
    ],
  },
  { id: 'sent', label: 'Sent' },
  { id: 'locked', label: 'Shared with legal', disabled: true },
]

const LAYERS = [
  { id: 'title', label: 'Title', icon: <Type /> },
  { id: 'cover', label: 'Cover photo', icon: <Image /> },
  { id: 'caption', label: 'Caption', icon: <FileText /> },
]

export function Preview() {
  return (
    <div className="w-72 max-w-full">
      <Tree aria-label="Folders" nodes={FOLDERS} defaultExpanded={['brand', 'photos']} defaultSelected="photos" />
    </div>
  )
}

export function Elbows() {
  return (
    <div className="w-56">
      <Tree aria-label="Folders" nodes={FOLDERS} defaultExpanded={['brand']} defaultSelected="logo" />
    </div>
  )
}

export function Chevrons() {
  return (
    <div className="w-56">
      <Tree chevron lines="straight" aria-label="Reports" nodes={REPORTS} defaultExpanded={['sales']} defaultSelected="forecast" />
    </div>
  )
}

export function Quiet() {
  return (
    <div className="w-56">
      <Tree chevron lines="none" aria-label="Reports" nodes={REPORTS} defaultExpanded={['sales']} defaultSelected="forecast" />
    </div>
  )
}

export function Badges() {
  return (
    <div className="w-64">
      <Tree chevron lines="straight" aria-label="Mail" nodes={INBOXES} defaultExpanded={['inbox']} defaultSelected="clients" />
    </div>
  )
}

export function Layers() {
  const [hidden, setHidden] = useState<readonly string[]>(['caption'])
  const flip = (id: string) => setHidden(hidden.includes(id) ? hidden.filter((other) => other !== id) : [...hidden, id])
  const layers = LAYERS.map((layer) => {
    const off = hidden.includes(layer.id)
    return { ...layer, trail: <Button size="sm" aria-label={off ? `Show ${layer.label}` : `Hide ${layer.label}`} icon={off ? <EyeOff /> : <Eye />} onClick={() => flip(layer.id)} /> }
  })
  return (
    <div className="w-64">
      <Tree aria-label="Layers" nodes={[{ id: 'poster', label: 'Poster', icon: <Group />, children: layers }]} defaultExpanded={['poster']} defaultSelected="cover" />
    </div>
  )
}

export function Controlled() {
  const [expanded, setExpanded] = useState<readonly string[]>(['brand'])
  return (
    <div className="flex h-72 w-64 flex-col gap-group">
      <div className="flex gap-inset">
        <Button size="md" variant="soft" onClick={() => setExpanded(['brand', 'photos', 'campaigns'])}>
          Expand all
        </Button>
        <Button size="md" variant="soft" onClick={() => setExpanded([])}>
          Collapse all
        </Button>
      </div>
      <Tree aria-label="Folders" nodes={FOLDERS} expanded={expanded} onExpandedChange={setExpanded} />
    </div>
  )
}
