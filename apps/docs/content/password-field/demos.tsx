'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Meter } from '@mattymroz/tessera/meter'
import { PasswordField } from '@mattymroz/tessera/password-field'
import { Text } from '@mattymroz/tessera/text'
import Circle from 'lucide-react/icons/circle'
import CircleCheck from 'lucide-react/icons/circle-check'
import KeyRound from 'lucide-react/icons/key-round'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const EYE = { showLabel: 'Show the password', capsLockLabel: 'Caps Lock is on' } as const
const FULL = 20
const LEVELS = [
  { from: 0, label: 'Too short' },
  { from: 8, label: 'Weak' },
  { from: 12, label: 'Fair' },
  { from: 16, label: 'Strong' },
] as const
const RULES = [
  { label: 'At least 12 characters', met: (text: string) => text.length >= 12 },
  { label: 'A digit or a sign', met: (text: string) => /[^\p{L}\s]/u.test(text) },
  { label: 'Upper and lower case', met: (text: string) => /\p{Lu}/u.test(text) && /\p{Ll}/u.test(text) },
] as const

export function Preview() {
  const [next, setNext] = useState('green-lamp-42')
  const [again, setAgain] = useState('')
  const wrong = again !== '' && again !== next
  return (
    <div className="w-80 max-w-full">
      <Card container>
        <CardHeader level={2} title="Change the password" />
        <Field>
          <FieldLabel>Current password</FieldLabel>
          <PasswordField {...EYE} placeholder="The one you use now" />
        </Field>
        <Field>
          <FieldLabel>New password</FieldLabel>
          <PasswordField {...EYE} autoComplete="new-password" value={next} onValueChange={setNext} />
        </Field>
        <div className="col-span-2">
          <Meter label="Strength" value={Math.min(next.length, FULL)} max={FULL} levels={LEVELS} summary={() => `${next.length} characters`} />
        </div>
        <Field invalid={wrong}>
          <FieldLabel>New password again</FieldLabel>
          <PasswordField {...EYE} autoComplete="new-password" value={again} onValueChange={setAgain} />
          {wrong && <FieldError match>The two are not the same.</FieldError>}
        </Field>
        <CardActions>
          <Button>Cancel</Button>
          <Button variant="solid">Save</Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Eye() {
  return (
    <div className="grid w-full max-w-64">
      <PasswordField aria-label="Password" showLabel="Show the password" capsLockLabel="Caps Lock is on" defaultValue="green-lamp-42" />
    </div>
  )
}

export function Word() {
  return (
    <div className="grid w-full max-w-64">
      <PasswordField variant="word" aria-label="Password" showLabel="Show" hideLabel="Hide" capsLockLabel="Caps Lock is on" defaultValue="green-lamp-42" />
    </div>
  )
}

export function WhileHeld() {
  return (
    <div className="grid w-full max-w-64">
      <PasswordField variant="hold" aria-label="Password" showLabel="Hold to show the password" capsLockLabel="Caps Lock is on" defaultValue="green-lamp-42" />
    </div>
  )
}

export function SignIn() {
  const [sent, setSent] = useState(false)
  return (
    <form
      className="@container flex w-72 max-w-full flex-col gap-card-small"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
    >
      <Field>
        <FieldLabel>E-mail</FieldLabel>
        <Input type="email" autoComplete="username" defaultValue="anna@example.com" />
      </Field>
      <Field>
        <FieldLabel>Password</FieldLabel>
        <PasswordField {...EYE} defaultValue="green-lamp-42" defaultRevealed />
      </Field>
      <Button type="submit" variant="solid">
        Sign in
      </Button>
      <Text variant="description">{sent ? 'Sent, and the password is hidden again.' : 'The password is visible until you sign in.'}</Text>
    </form>
  )
}

export function Rules() {
  const [password, setPassword] = useState('green lamp')
  return (
    <div className="@container flex w-72 max-w-full flex-col gap-group">
      <Field>
        <FieldLabel>New password</FieldLabel>
        <PasswordField {...EYE} autoComplete="new-password" defaultRevealed value={password} onValueChange={setPassword} />
      </Field>
      <ul className="flex flex-col gap-inset">
        {RULES.map(({ label, met }) => (
          <li key={label} className="flex items-center gap-group">
            {met(password) ? <CircleCheck className="size-4" aria-label="Met" /> : <Circle className="size-4" aria-label="Not met" />}
            <Text variant="description">{label}</Text>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Secret() {
  return (
    <form className="@container flex w-80 max-w-full items-end gap-group" onSubmit={(event) => event.preventDefault()}>
      <div className="flex-1">
        <Field>
          <FieldLabel>API key</FieldLabel>
          <FieldDescription>Stays on this computer.</FieldDescription>
          <PasswordField
            showLabel="Show the key"
            capsLockLabel="Caps Lock is on"
            start={<KeyRound />}
            autoComplete="off"
            data-1p-ignore=""
            data-bwignore=""
            data-lpignore="true"
            defaultValue="atlas-green-lamp-42"
          />
        </Field>
      </div>
      <Button type="submit" variant="solid">
        Save
      </Button>
    </form>
  )
}

export function Sizes() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-group">
      {SIZES.map((size) => (
        <PasswordField key={size} {...EYE} size={size} aria-label={`Password, ${size}`} defaultValue="green-lamp-42" />
      ))}
      <PasswordField {...EYE} aria-label="Password, wrong" defaultValue="green" aria-invalid />
      <PasswordField {...EYE} aria-label="Password, off" defaultValue="green-lamp-42" disabled />
    </div>
  )
}
