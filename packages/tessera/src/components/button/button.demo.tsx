'use client'

import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import ChevronDown from 'lucide-react/icons/chevron-down'
import Copy from 'lucide-react/icons/copy'
import Plus from 'lucide-react/icons/plus'
import Trash from 'lucide-react/icons/trash'
import { useState } from 'react'

export function Preview() {
  const [used, setUsed] = useState(0)
  const use = () => setUsed((count) => count + 1)
  return (
    <Group>
      <Button onClick={use}>Save changes</Button>
      <Button variant="soft" onClick={use}>
        Cancel
      </Button>
      <Button variant="raised" onClick={use}>
        Preview
      </Button>
      <Button variant="ghost" onClick={use}>
        Skip
      </Button>
      <Text quiet numeric>{`Used ${used} times`}</Text>
    </Group>
  )
}

export function InRow() {
  return <Button icon={<Plus />}>Add</Button>
}

export function Icons() {
  return (
    <Group>
      <Button icon={<Plus />}>New page</Button>
      <Button variant="soft" iconEnd={<ChevronDown />}>
        Options
      </Button>
      <Button variant="raised" icon={<Copy />}>
        Copy
      </Button>
      <Button icon={<Plus />} label="Add" />
      <Button variant="soft" icon={<Copy />} label="Copy" />
      <Button variant="raised" icon={<Copy />} label="Copy to the board" />
      <Button variant="ghost" icon={<Trash />} label="Delete" />
    </Group>
  )
}

export function Danger() {
  return (
    <Group>
      <Button variant="soft" tone="danger" icon={<Trash />}>
        Delete page
      </Button>
      <Button variant="ghost" tone="danger">
        Remove
      </Button>
    </Group>
  )
}

export function Busy() {
  const [sent, setSent] = useState(0)
  const [busy, setBusy] = useState(false)
  const send = () => {
    setBusy(true)
    setSent((count) => count + 1)
  }
  return (
    <Group>
      <Button busy={busy} onClick={send}>
        Send invite
      </Button>
      <Button variant="soft" onClick={() => setBusy(false)}>
        Answer
      </Button>
      <Text numeric>{`Sent ${sent}`}</Text>
    </Group>
  )
}

export function Shortcuts() {
  const [done, setDone] = useState('Nothing done yet')
  return (
    <Group>
      <Button shortcut="Mod+S" onClick={() => setDone('Saved')}>
        Save
      </Button>
      <Button variant="soft" icon={<Copy />} label="Copy" shortcut="Alt+C" onClick={() => setDone('Copied')} />
      <Text quiet>{done}</Text>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column" align="start">
      <Group>
        <Button disabled>Save changes</Button>
        <Button variant="soft" disabled>
          Cancel
        </Button>
        <Button variant="raised" disabled>
          Preview
        </Button>
        <Button variant="ghost" disabled>
          Skip
        </Button>
        <Button variant="soft" tone="danger" disabled>
          Delete
        </Button>
      </Group>
      <Group>
        <Button busy>Save changes</Button>
        <Button variant="soft" icon={<Copy />} busy>
          Copying
        </Button>
        <Button variant="ghost" icon={<Plus />} label="Add" busy />
      </Group>
      <Group axis="column" align="stretch" gap="gap">
        <Button variant="soft">Save as a draft</Button>
        <Button variant="soft" iconEnd={<ChevronDown />}>
          Save as a draft
        </Button>
        <Button variant="soft" icon={<Copy />}>
          Save as a draft of a longer name
        </Button>
      </Group>
      <Button hug>OK</Button>
      <Button variant="soft" icon={<Copy />} iconEnd={<ChevronDown />}>
        https://tessera.example/a-very-long-address-without-a-single-space-in-it-that-has-to-end-somewhere
      </Button>
      <Button variant="soft" href="#extremes">
        A link that looks like a button
      </Button>
    </Group>
  )
}
