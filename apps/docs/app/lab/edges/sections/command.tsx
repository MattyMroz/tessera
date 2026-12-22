'use client'

import { Command, CommandHint } from '@mattymroz/tessera/command'
import Plus from 'lucide-react/icons/plus'
import { Edge, LONG } from '../edge'
import { ADDRESS } from '../overflow-texts'

const MANY = [{ label: 'A hundred', options: Array.from({ length: 100 }, (_, index) => ({ id: `row-${index}`, label: `Row ${index + 1}` })) }]

const LENGTHS = [
  {
    label: LONG,
    options: [
      { id: 'one', label: 'A', keys: ['A'] },
      { id: 'text', label: LONG, icon: <Plus />, hint: LONG },
      { id: 'address', label: ADDRESS, hint: ADDRESS, keys: ['Ctrl', 'Shift', 'P'] },
      { id: 'page', label: LONG, hint: 'More', page: { title: LONG, back: 'Back', placeholder: LONG, groups: MANY } },
      { id: 'off', label: 'Disabled', disabled: true, hint: LONG },
    ],
  },
]

export function CommandEdge() {
  return (
    <Edge data-edge-component="command" title="Command">
      <Command
        aria-label="Every length"
        placeholder={LONG}
        empty={LONG}
        groups={LENGTHS}
        hints={<CommandHint keys={['Enter']}>{LONG}</CommandHint>}
        status={(count) => `${count} found`}
      />
      <Command aria-label="Nothing to show" placeholder="Search" empty={LONG} groups={[]} rows={2} />
      <Command variant="plain" aria-label="Loading" placeholder="Search" empty="Nothing" loading={LONG} groups={[]} rows={2} />
      <Command size="xs" aria-label="The smallest" placeholder="Search" empty="Nothing" groups={MANY} rows={4} status={(count) => `${count} rows`} />
      <Command variant="plain" size="xl" aria-label="The largest" placeholder="Search" empty="Nothing" groups={MANY} rows={3} status={(count) => `${count} rows`} />
    </Edge>
  )
}
