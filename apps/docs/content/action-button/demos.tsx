'use client'

import { ActionButton, type ActionState } from '@mattymroz/tessera/action-button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { OtpField } from '@mattymroz/tessera/otp-field'
import { Text } from '@mattymroz/tessera/text'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import Copy from 'lucide-react/icons/copy'
import Trash2 from 'lucide-react/icons/trash-2'
import { useRef, useState } from 'react'

const ADDRESS = 'https://trips.example/lisbon'
const PIN = '1234'
const DAYS = 7
const KEYS = [
  { name: 'Production', value: 'live_8f2c71e9a641d0' },
  { name: 'Preview builds', value: 'test_b05d3a94c7e218' },
  { name: 'The laptop at home, only for the longest exports', value: 'test_41d06e8fb2c973' },
]
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const wait = (time: number) => new Promise<void>((resolve) => setTimeout(resolve, time))

export function Preview() {
  const [planned, setPlanned] = useState(0)
  const plan = async (signal: AbortSignal) => {
    const start = planned === DAYS ? 0 : planned
    setPlanned(start)
    for (let day = start + 1; day <= DAYS; day += 1) {
      await wait(1200)
      if (signal.aborted) return
      setPlanned(day)
    }
  }
  return (
    <div className="w-full max-w-md">
      <Card container>
        <CardHeader
          level={3}
          title="Seven days in Lisbon"
          description={
            <Text variant="description" numeric>
              {`${planned} of ${DAYS} days planned`}
            </Text>
          }
          action={
            <ActionButton variant="soft" clock stopLabel="Stop" workingLabel="Planning" doneLabel="Planned" failedLabel="Try again" onAction={plan}>
              Plan the days
            </ActionButton>
          }
        />
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input defaultValue="Seven days in Lisbon" />
        </Field>
        <Field>
          <FieldLabel>Shared link</FieldLabel>
          <Input
            readOnly
            defaultValue={ADDRESS}
            end={
              <ActionButton
                size="sm"
                icon={<Copy />}
                aria-label="Copy the link"
                workingLabel="Copying"
                doneLabel="Copied"
                failedLabel="Not copied"
                onAction={() => navigator.clipboard.writeText(ADDRESS)}
              />
            }
          />
        </Field>
        <CardActions>
          <ActionButton
            hold
            variant="soft"
            tone="danger"
            icon={<Trash2 />}
            workingLabel="Deleting"
            doneLabel="Deleted"
            failedLabel="Try again"
            onAction={() => wait(900)}
          >
            Hold to delete
          </ActionButton>
          <ActionButton variant="solid" workingLabel="Saving" doneLabel="Saved" failedLabel="Try again" onAction={() => wait(1400)}>
            Save changes
          </ActionButton>
        </CardActions>
      </Card>
    </div>
  )
}

export function Save() {
  return (
    <ActionButton variant="solid" workingLabel="Saving" doneLabel="Saved" failedLabel="Try again" onAction={() => wait(1400)}>
      Save changes
    </ActionButton>
  )
}

export function CopyLink() {
  return (
    <ActionButton
      variant="soft"
      icon={<Copy />}
      workingLabel="Copying"
      doneLabel="Copied"
      failedLabel="Not copied"
      onAction={() => navigator.clipboard.writeText(ADDRESS)}
    >
      Copy the link
    </ActionButton>
  )
}

export function Hold() {
  return (
    <ActionButton
      hold
      variant="soft"
      tone="danger"
      icon={<Trash2 />}
      workingLabel="Deleting"
      doneLabel="Deleted"
      failedLabel="Try again"
      onAction={() => wait(900)}
    >
      Hold to delete
    </ActionButton>
  )
}

export function Stop() {
  return (
    <ActionButton
      clock
      variant="solid"
      stopLabel="Stop"
      workingLabel="Planning"
      doneLabel="Planned"
      failedLabel="Try again"
      onAction={() => wait(12000)}
    >
      Plan the days
    </ActionButton>
  )
}

export function Retry() {
  const tries = useRef(0)
  const [problem, setProblem] = useState('')
  const send = async () => {
    setProblem('')
    await wait(1200)
    tries.current += 1
    if (tries.current % 2 === 1) throw new Error('No connection. The report is still here.')
  }
  return (
    <div className="flex w-80 max-w-full flex-col items-center gap-group">
      <ActionButton
        variant="solid"
        workingLabel="Sending"
        doneLabel="Sent"
        failedLabel="Send it again"
        onAction={send}
        onFail={(error) => setProblem(error instanceof Error ? error.message : String(error))}
      >
        Send the report
      </ActionButton>
      <Text variant={problem ? 'error' : 'description'}>{problem || 'The first try fails, the second one works.'}</Text>
    </div>
  )
}

export function FromOutside() {
  const [state, setState] = useState<ActionState>('idle')
  const [pin, setPin] = useState('')
  const unlock = async () => {
    setState('working')
    await wait(1400)
    setState(pin === PIN ? 'done' : 'failed')
    await wait(1600)
    setState('idle')
  }
  return (
    <form
      className="flex flex-wrap items-center justify-center gap-group"
      onSubmit={(event) => {
        event.preventDefault()
        void unlock()
      }}
    >
      <OtpField mask length={4} aria-label="PIN" cellLabel={(place, length) => `Digit ${place} of ${length}`} value={pin} onValueChange={setPin} />
      <ActionButton type="submit" variant="solid" state={state} workingLabel="Checking" doneLabel="Unlocked" failedLabel="Wrong PIN">
        Unlock
      </ActionButton>
    </form>
  )
}

export function Icons() {
  return (
    <div className="w-96 max-w-full">
      <ItemList aria-label="Keys of the project" variant="tiles">
        {KEYS.map(({ name, value }) => (
          <Item
            key={value}
            title={name}
            description={value}
            actions={
              <Tooltip content="Copy">
                <ActionButton
                  icon={<Copy />}
                  aria-label={`Copy the key ${name}`}
                  workingLabel="Copying"
                  doneLabel="Copied"
                  failedLabel="Not copied"
                  onAction={() => navigator.clipboard.writeText(value)}
                />
              </Tooltip>
            }
          />
        ))}
      </ItemList>
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex flex-col items-center gap-group">
      {SIZES.map((size) => (
        <div key={size} className="flex items-center gap-group">
          <ActionButton size={size} variant="solid" workingLabel="Saving" doneLabel="Saved" failedLabel="Try again" onAction={() => wait(1400)}>
            Save changes
          </ActionButton>
          <ActionButton
            size={size}
            variant="soft"
            icon={<Copy />}
            workingLabel="Copying"
            doneLabel="Copied"
            failedLabel="Not copied"
            onAction={() => navigator.clipboard.writeText(ADDRESS)}
          >
            Copy the link
          </ActionButton>
          <ActionButton
            hold
            size={size}
            variant="soft"
            tone="danger"
            icon={<Trash2 />}
            aria-label={`Hold to delete, ${size}`}
            workingLabel="Deleting"
            doneLabel="Deleted"
            failedLabel="Try again"
            onAction={() => wait(900)}
          />
        </div>
      ))}
    </div>
  )
}
