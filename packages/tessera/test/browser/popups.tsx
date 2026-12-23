'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Dialog } from '@mattymroz/tessera/dialog'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Menu, MenuItem } from '@mattymroz/tessera/menu'
import { Popover } from '@mattymroz/tessera/popover'
import { Select } from '@mattymroz/tessera/select'
import { Sheet } from '@mattymroz/tessera/sheet'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import Ellipsis from 'lucide-react/icons/ellipsis'
import X from 'lucide-react/icons/x'
import { useEffect, useRef, useState, type SyntheticEvent } from 'react'

const WINDOWS = Object.entries({ dialog: Dialog, sheet: Sheet, popover: Popover })

const LANGUAGES = [{ id: 'en', title: 'English' }]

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
      {WINDOWS.map(([kind, Window]) => (
        <Field key={kind} label={`Author from a ${kind}`} name={kind} hint="Everybody sees it." error="It is wrong." validate={check}>
          <Input
            defaultValue="Ada"
            end={
              <Window trigger={<Button variant="ghost">{`New in a ${kind}`}</Button>} title="New author" closeLabel="Close">
                <Input label="Name" name="name" />
                <Slider label="Age" />
                <Field label="City">
                  <Input />
                </Field>
              </Window>
            }
          />
        </Field>
      ))}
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
      {WINDOWS.map(([kind, Window]) => (
        <Group key={kind}>
          <Window
            trigger={<Button>{`Invite in a ${kind}`}</Button>}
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
          </Window>
          <Window trigger={<Button>{`Read the rules in a ${kind}`}</Button>} title="Rules" closeLabel="Close">
            {RULES.map((rule) => (
              <Text key={rule}>{rule}</Text>
            ))}
            <Checkbox>I have read them</Checkbox>
          </Window>
        </Group>
      ))}
      <Text>{`Sent: ${sent.join(', ')}.`}</Text>
    </Group>
  )
}

export function Cards() {
  const [names, setNames] = useState(['Winter', 'Spring', 'Summer', 'Autumn'])
  const [doomed, setDoomed] = useState<string>()
  const remove = (gone: string | undefined): void => {
    setNames(names.filter((name) => name !== gone))
    setDoomed(undefined)
  }
  useSignal('leave', () => remove(names[0]))
  return (
    <Group axis="column">
      {names.map((name) => (
        <Card
          key={name}
          title={name}
          action={
            <Menu trigger={<Button variant="ghost" icon={<Ellipsis />} label={`More about ${name}`} />}>
              <MenuItem onSelect={() => remove(name)}>Delete</MenuItem>
              <MenuItem onSelect={() => setDoomed(name)}>Ask and delete</MenuItem>
            </Menu>
          }
        />
      ))}
      <Dialog
        open={doomed !== undefined}
        onOpenChange={() => setDoomed(undefined)}
        title="Delete it?"
        closeLabel="Close"
        actions={<Button onClick={() => remove(doomed)}>Delete for good</Button>}
      />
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
      <Tooltip label="A window with one word" shortcut="W">
        <Dialog trigger={<Button>Window</Button>} title="Word" closeLabel="Close" />
      </Tooltip>
      <Tooltip label="What the readers see">
        <Select label="Language" items={LANGUAGES} placeholder="Choose" />
      </Tooltip>
      <Menu
        trigger={
          <Tooltip label="Everything else">
            <Button>More</Button>
          </Tooltip>
        }
      >
        <MenuItem onSelect={() => undefined}>Copy</MenuItem>
      </Menu>
      <Tooltip label="One letter a week">
        <Checkbox>Letters</Checkbox>
      </Tooltip>
      <Tooltip label="Remove">
        <Button icon={<X />} label="Remove" />
      </Tooltip>
      <Tooltip label="Save">
        <Dialog trigger={<Button>Save</Button>} title="Saving" closeLabel="Close" />
      </Tooltip>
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
