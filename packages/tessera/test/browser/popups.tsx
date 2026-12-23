'use client'

import { Button } from '@mattymroz/tessera/button'
import { Dialog } from '@mattymroz/tessera/dialog'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Menu, MenuItem } from '@mattymroz/tessera/menu'
import { Text } from '@mattymroz/tessera/text'
import X from 'lucide-react/icons/x'
import { useEffect, useState } from 'react'

function useSignal(name: string, answer: () => void): void {
  useEffect(() => {
    addEventListener(name, answer)
    return () => removeEventListener(name, answer)
  })
}

export function FromFields() {
  const [unit, setUnit] = useState('px')
  return (
    <Group>
      <Input
        label="Width"
        defaultValue="1200"
        end={
          <Menu trigger={<Button variant="ghost">{unit}</Button>}>
            <MenuItem onSelect={() => setUnit('mm')}>Millimeters</MenuItem>
          </Menu>
        }
      />
      <Input
        label="Author"
        defaultValue="Ada"
        end={
          <Dialog trigger={<Button variant="ghost">New</Button>} title="New author" closeLabel="Close">
            <Input label="Name" />
            <Text>Everybody sees it.</Text>
          </Dialog>
        }
      />
    </Group>
  )
}

export function Leaving() {
  const [isThere, setThere] = useState(true)
  useSignal('leave', () => setThere(false))
  return (
    <Group>
      <Text>The app stands</Text>
      {isThere && <Button variant="soft" icon={<X />} label="Remove" />}
    </Group>
  )
}
