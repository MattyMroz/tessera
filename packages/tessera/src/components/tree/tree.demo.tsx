'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Menu, MenuItem, MenuLine } from '@mattymroz/tessera/menu'
import { Text } from '@mattymroz/tessera/text'
import { Tree, type TreeItem } from '@mattymroz/tessera/tree'
import Ellipsis from 'lucide-react/icons/ellipsis'
import FileImage from 'lucide-react/icons/file-image'
import FileText from 'lucide-react/icons/file-text'
import Folder from 'lucide-react/icons/folder'
import FolderOpen from 'lucide-react/icons/folder-open'
import FolderPlus from 'lucide-react/icons/folder-plus'
import Trash2 from 'lucide-react/icons/trash-2'
import { useState } from 'react'

const FOLDER = { icon: <Folder />, iconOpen: <FolderOpen /> } as const

const FILES: readonly TreeItem[] = [
  {
    ...FOLDER,
    id: 'train',
    title: 'Night train',
    items: [
      {
        ...FOLDER,
        id: 'twelve',
        title: 'Chapter 12',
        end: '26',
        items: [
          { id: 'cover', title: 'cover.png', icon: <FileImage /> },
          { id: 'page-1', title: 'page-01.png', icon: <FileImage /> },
          { id: 'page-2', title: 'page-02.png', icon: <FileImage /> },
          { id: 'letters', title: 'letters.json', icon: <FileText /> },
        ],
      },
      { ...FOLDER, id: 'eleven', title: 'Chapter 11', end: '31', items: [{ id: 'eleven-notes', title: 'notes.md', icon: <FileText /> }] },
      { id: 'people', title: 'people.md', icon: <FileText /> },
    ],
  },
  { ...FOLDER, id: 'harbour', title: 'Harbour lights', items: [{ id: 'harbour-cover', title: 'cover.png', icon: <FileImage /> }] },
  { id: 'glossary', title: 'glossary.md', icon: <FileText /> },
]

const CONTENTS: readonly TreeItem[] = [
  {
    id: 'start',
    title: 'Start',
    items: [
      { id: 'install', title: 'Installation' },
      { id: 'theme', title: 'Theming', items: [{ id: 'color', title: 'Color' }, { id: 'corners', title: 'Corners' }] },
    ],
  },
  { id: 'elements', title: 'Elements', items: [{ id: 'button', title: 'Button' }, { id: 'tree', title: 'Tree' }] },
  { id: 'changes', title: 'Changelog' },
]

const BRANCHES = ['start', 'theme', 'elements']

export function Preview() {
  return (
    <Card title="Files">
      <Tree label="Files" items={FILES} defaultOpenItems={['train', 'twelve']} defaultValue="page-1" />
    </Card>
  )
}

function without(items: readonly TreeItem[], id: string): readonly TreeItem[] {
  return items.filter((item) => item.id !== id).map((item) => (item.items ? { ...item, items: without(item.items, id) } : item))
}

export function Actions() {
  const [items, setItems] = useState(FILES)
  return (
    <Card title="Files">
      <Tree
        label="Files"
        items={items}
        defaultOpenItems={['train', 'eleven']}
        empty="Everything is deleted."
        actions={({ id, title }) => (
          <Menu trigger={<Button variant="ghost" icon={<Ellipsis />} label={`More about ${title}`} />}>
            <MenuItem icon={<FolderPlus />} onSelect={() => setItems([...items, { ...FOLDER, id: `${id}-copy-${items.length}`, title: `${title} copy` }])}>
              Copy to the top
            </MenuItem>
            <MenuLine />
            <MenuItem icon={<Trash2 />} tone="danger" onSelect={() => setItems(without(items, id))}>
              Delete
            </MenuItem>
          </Menu>
        )}
      />
    </Card>
  )
}

export function Controlled() {
  const [openItems, setOpenItems] = useState<readonly string[]>(['start'])
  const [page, setPage] = useState('install')
  return (
    <Card
      title="Contents"
      actions={
        <Group>
          <Button variant="soft" onClick={() => setOpenItems(BRANCHES)}>
            Open all
          </Button>
          <Button variant="ghost" onClick={() => setOpenItems([])}>
            Close all
          </Button>
        </Group>
      }
    >
      <Group axis="column">
        <Tree label="Contents" items={CONTENTS} openItems={openItems} onOpenItemsChange={setOpenItems} value={page} onValueChange={setPage} />
        <Text kind="caption" quiet>
          Shown now: {page}
        </Text>
      </Group>
    </Card>
  )
}

function nest(level: number): TreeItem {
  const title = `Level ${level} with a name that does not fit`
  return { ...FOLDER, id: `level-${level}`, title, end: String(level), ...(level < 12 ? { items: [nest(level + 1)] } : {}) }
}

export function Extremes() {
  return (
    <Group axis="column" gap="near">
      <Card title="Twelve levels">
        <Tree label="Twelve levels" items={[nest(1)]} defaultOpenItems={Array.from({ length: 12 }, (_, index) => `level-${index + 1}`)} />
      </Card>
      <Card title="Edges">
        <Tree
          label="Edges"
          defaultOpenItems={['off-open']}
          items={[
            { id: 'word', title: 'averyveryverylongnamewithoutasinglespaceinsideit.png', icon: <FileImage /> },
            { id: 'plain', title: 'No icon', items: [{ id: 'inside', title: 'Inside' }] },
            { id: 'off', title: 'Out of use', icon: <Folder />, disabled: true, items: [{ id: 'never', title: 'Never seen' }] },
            { id: 'off-open', title: 'Out of use and open', icon: <Folder />, disabled: true, items: [{ id: 'seen', title: 'Still works' }] },
            { id: 'nothing', title: 'Empty folder', icon: <Folder />, items: [] },
          ]}
        />
      </Card>
      <Card title="Nothing">
        <Tree label="Nothing" items={[]} empty="No files yet." />
      </Card>
    </Group>
  )
}
