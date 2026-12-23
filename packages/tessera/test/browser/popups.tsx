'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Dialog } from '@mattymroz/tessera/dialog'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Menu, MenuItem } from '@mattymroz/tessera/menu'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import X from 'lucide-react/icons/x'
import { useEffect, useRef, useState, type SyntheticEvent } from 'react'

const RULES = Array.from({ length: 30 }, (_, index) => `Rule ${index + 1}. Every page is read by two people.`)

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

export function InField() {
  const [checked, setChecked] = useState<readonly string[]>([])
  const check = (value: unknown): null => {
    setChecked((all) => [...all, String(value)])
    return null
  }
  return (
    <Group axis="column">
      <Field label="Author" name="author" hint="Everybody sees it." error="It is wrong." validate={check}>
        <Input
          defaultValue="Ada"
          end={
            <Dialog trigger={<Button variant="ghost">New</Button>} title="New author" closeLabel="Close">
              <Input label="Name" name="name" />
              <Slider label="Age" />
              <Field label="City">
                <Input />
              </Field>
            </Dialog>
          }
        />
      </Field>
      <Text>{`Checked: ${checked.join(', ')}.`}</Text>
    </Group>
  )
}

export function InForm() {
  const [sent, setSent] = useState<readonly string[]>([])
  const tell = (what: string) => (event: SyntheticEvent) => {
    event.preventDefault()
    setSent((all) => [...all, what])
  }
  return (
    <Group as="form" axis="column" onSubmit={tell('page')} onReset={tell('page brought back')}>
      <Dialog
        trigger={<Button>Invite</Button>}
        title="Invite"
        closeLabel="Close"
        onSubmit={tell('window')}
        actions={
          <>
            <Button variant="ghost" type="reset">
              Clear
            </Button>
            <Button type="submit">Send</Button>
          </>
        }
      >
        <Input label="Name" defaultValue="Ada" />
      </Dialog>
      <Dialog trigger={<Button>Read the rules</Button>} title="Rules" closeLabel="Close">
        {RULES.map((rule) => (
          <Text key={rule}>{rule}</Text>
        ))}
        <Checkbox>I have read them</Checkbox>
      </Dialog>
      <Text>{`Sent: ${sent.join(', ')}.`}</Text>
    </Group>
  )
}

export function OnButtons() {
  const opener = useRef<HTMLButtonElement>(null)
  return (
    <Group>
      <Dialog ref={opener} data-kept="yes" trigger={<Button>Open the window</Button>} title="Window" closeLabel="Close" />
      <Button variant="soft" onClick={() => opener.current?.focus()}>
        Focus the window
      </Button>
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
