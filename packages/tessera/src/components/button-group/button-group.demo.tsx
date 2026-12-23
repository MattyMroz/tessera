'use client'

import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Menu, MenuItem } from '@mattymroz/tessera/menu'
import { Select } from '@mattymroz/tessera/select'
import { Text } from '@mattymroz/tessera/text'
import ChevronDown from 'lucide-react/icons/chevron-down'
import Crop from 'lucide-react/icons/crop'
import Download from 'lucide-react/icons/download'
import FlipHorizontal2 from 'lucide-react/icons/flip-horizontal-2'
import Images from 'lucide-react/icons/images'
import Languages from 'lucide-react/icons/languages'
import Redo2 from 'lucide-react/icons/redo-2'
import RotateCw from 'lucide-react/icons/rotate-cw'
import Trash2 from 'lucide-react/icons/trash-2'
import Undo2 from 'lucide-react/icons/undo-2'
import { useState } from 'react'

const LANGUAGES = [
  { id: 'en', title: 'English' },
  { id: 'pl', title: 'Polish' },
  { id: 'pt', title: 'Portuguese' },
]

function Picture() {
  return (
    <ButtonGroup label="Edit the picture">
      <Button variant="soft" icon={<Crop />}>
        Crop
      </Button>
      <Button variant="soft" icon={<RotateCw />}>
        Rotate
      </Button>
      <Button variant="soft" icon={<FlipHorizontal2 />}>
        Flip
      </Button>
    </ButtonGroup>
  )
}

function Export() {
  const [last, setLast] = useState('nothing yet')
  return (
    <Group>
      <ButtonGroup label="Export">
        <Button icon={<Download />} onClick={() => setLast('chapter 12')}>
          Export
        </Button>
        <Menu trigger={<Button icon={<ChevronDown />} label="More ways to export" />}>
          <MenuItem icon={<Images />} onSelect={() => setLast('pictures')}>
            Pictures only
          </MenuItem>
          <MenuItem icon={<Languages />} onSelect={() => setLast('words')}>
            Words only
          </MenuItem>
        </Menu>
      </ButtonGroup>
      <Text quiet>{`Exported: ${last}`}</Text>
    </Group>
  )
}

export function Preview() {
  return (
    <Group>
      <Picture />
      <Export />
    </Group>
  )
}

export function InRow() {
  return (
    <ButtonGroup label="History">
      <Button variant="soft" icon={<Undo2 />} label="Undo" />
      <Button variant="soft" icon={<Redo2 />} label="Redo" />
    </ButtonGroup>
  )
}

export function Looks() {
  return (
    <Group>
      {(['solid', 'soft', 'raised'] as const).map((variant) => (
        <ButtonGroup key={variant} label={`Pages, ${variant}`}>
          <Button variant={variant}>First</Button>
          <Button variant={variant}>Previous</Button>
          <Button variant={variant}>Next</Button>
        </ButtonGroup>
      ))}
    </Group>
  )
}

export function WithSelect() {
  return (
    <Card title="Translate" description="Every page of the chapter, one after another.">
      <ButtonGroup label="Translate into">
        <Select label="Language" placeholder="Language" items={LANGUAGES} />
        <Button variant="soft" icon={<Languages />}>
          Translate
        </Button>
      </ButtonGroup>
    </Card>
  )
}

export function Extremes() {
  return (
    <Group axis="column" align="start">
      <ButtonGroup label="Only one">
        <Button variant="soft">Alone</Button>
      </ButtonGroup>
      <ButtonGroup label="Something is off">
        <Button variant="soft">Approve</Button>
        <Button variant="soft" disabled>
          Merge
        </Button>
        <Button variant="soft" tone="danger" icon={<Trash2 />}>
          Delete
        </Button>
      </ButtonGroup>
      <ButtonGroup label="Something works">
        <Button busy>Publish</Button>
        <Button>Later</Button>
      </ButtonGroup>
      <ButtonGroup label="Very long names">
        <Button variant="soft">Show every picture of the whole chapter</Button>
        <Button variant="soft">Averyveryverylongwordwithoutasinglespaceinsideit</Button>
      </ButtonGroup>
    </Group>
  )
}
