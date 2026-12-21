'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Text } from '@mattymroz/tessera/text'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import Save from 'lucide-react/icons/save'
import Search from 'lucide-react/icons/search'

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

export function Joined() {
  return <Kbd keys={['Ctrl', 'Shift', 'S']} />
}

export function Apart() {
  return <Kbd variant="apart" keys={['Ctrl', 'Shift', 'S']} />
}

export function Plus() {
  return <Kbd variant="plus" keys={['Ctrl', 'Shift', 'S']} />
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
      <Button variant="soft" aria-label="Save" icon={<Save />} />
    </Tooltip>
  )
}

export function InSearch() {
  return (
    <div className="flex w-full max-w-72 flex-col">
      <Input aria-label="Search" placeholder="Search" start={<Search />} end={<Kbd size="sm" keys={['Ctrl', 'K']} />} />
    </div>
  )
}
