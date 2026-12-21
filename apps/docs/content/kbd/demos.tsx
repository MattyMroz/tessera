'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Text } from '@mattymroz/tessera/text'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import Disk from 'lucide-react/icons/save'

const SHORTCUTS = [
  { action: 'Find', keys: ['Ctrl', 'F'] },
  { action: 'Save', keys: ['Ctrl', 'S'] },
  { action: 'Save as', keys: ['Ctrl', 'Shift', 'S'] },
  { action: 'Close', keys: ['Esc'] },
] as const

export function Preview() {
  return (
    <>
      <Kbd>Esc</Kbd>
      <Kbd keys={['Ctrl', 'K']} />
      <Kbd keys={['Ctrl', 'Shift', 'S']} />
    </>
  )
}

export function Separate() {
  return <Kbd keys={['Ctrl', 'Shift', 'S']} />
}

export function Together() {
  return <Kbd>Ctrl Shift S</Kbd>
}

export function SideBySide() {
  return (
    <span className="flex gap-inset">
      <Kbd>Ctrl</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>S</Kbd>
    </span>
  )
}

export function Plain() {
  return <Text variant="kbd">Ctrl+Shift+S</Text>
}

export function Shortcuts() {
  return (
    <div className="w-full max-w-72">
      <Card>
        <ul className="flex flex-col gap-group">
          {SHORTCUTS.map(({ action, keys }) => (
            <li key={action} className="flex items-center justify-between gap-group">
              {action}
              <Kbd size="sm" keys={keys} />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export function Sentence() {
  return (
    <Text as="p">
      Press <Kbd size="xs" keys={['Ctrl', 'K']} /> to search and <Kbd size="xs">Esc</Kbd> to go back.
    </Text>
  )
}

export function InTooltip() {
  return (
    <Tooltip
      content={
        <>
          Save <Kbd size="xs" keys={['Ctrl', 'S']} />
        </>
      }
    >
      <Button variant="soft" aria-label="Save" icon={<Disk />} />
    </Tooltip>
  )
}
