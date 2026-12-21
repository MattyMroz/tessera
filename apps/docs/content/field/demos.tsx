'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { Textarea } from '@mattymroz/tessera/textarea'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useRef, useState } from 'react'

const TAKEN = ['admin', 'support']

export function Preview() {
  return (
    <div className="w-full max-w-120">
      <Card container>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <FieldDescription>Shown next to your comments.</FieldDescription>
          <Input defaultValue="Anna Nowak" />
        </Field>
        <Field>
          <FieldLabel>E-mail</FieldLabel>
          <Input type="email" required defaultValue="anna@example.com" />
          <FieldError>Write a full address, such as anna@example.com.</FieldError>
        </Field>
        <Field>
          <FieldLabel>Updates</FieldLabel>
          <ToggleGroup aria-label="Updates" defaultValue="Weekly">
            <ToggleGroupItem value="Daily">Daily</ToggleGroupItem>
            <ToggleGroupItem value="Weekly">Weekly</ToggleGroupItem>
          </ToggleGroup>
        </Field>
      </Card>
    </div>
  )
}

export function Beside() {
  return (
    <div className="w-full">
      <Card>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <FieldDescription>Shown to the team.</FieldDescription>
          <Input defaultValue="Anna Nowak" />
        </Field>
      </Card>
    </div>
  )
}

export function Above() {
  return (
    <div className="w-full max-w-72">
      <Card container>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <FieldDescription>Shown to the team.</FieldDescription>
          <Input defaultValue="Anna Nowak" />
        </Field>
      </Card>
    </div>
  )
}

export function Wrong() {
  const [email, setEmail] = useState('anna@')
  const wrong = !email.includes('.')
  return (
    <div className="w-full max-w-72">
      <Card container>
        <Field invalid={wrong}>
          <FieldLabel>E-mail</FieldLabel>
          <Input type="email" value={email} onValueChange={setEmail} />
          <FieldError match={wrong}>Add the part after @.</FieldError>
        </Field>
      </Card>
    </div>
  )
}

export function Check() {
  return (
    <div className="w-full max-w-72">
      <Card container>
        <Field validate={(value) => (TAKEN.includes(String(value)) ? 'This name is taken.' : null)}>
          <FieldLabel>User name</FieldLabel>
          <FieldDescription>Write admin and press Tab.</FieldDescription>
          <Input required defaultValue="anna" />
          <FieldError />
        </Field>
      </Card>
    </div>
  )
}

export function Locked() {
  return (
    <div className="w-full max-w-120">
      <Card container>
        <Field disabled>
          <FieldLabel>Workspace</FieldLabel>
          <FieldDescription>Set by the owner.</FieldDescription>
          <Input defaultValue="Atlas" />
        </Field>
        <Field>
          <FieldLabel>Your role</FieldLabel>
          <FieldDescription>Anyone can see it.</FieldDescription>
          <RadioGroup defaultValue="editor">
            <Radio value="editor">Editor</Radio>
            <Radio value="reader">Reader</Radio>
          </RadioGroup>
        </Field>
      </Card>
    </div>
  )
}

export function Form() {
  const field = useRef<{ validate: () => void }>(null)
  return (
    <form
      noValidate
      className="w-full max-w-96"
      onSubmit={(event) => {
        event.preventDefault()
        field.current?.validate()
      }}
    >
      <Card>
        <Field actionsRef={field}>
          <FieldLabel>What went wrong</FieldLabel>
          <Textarea required maxRows={6} placeholder="Tell us what you did just before" />
          <FieldError>Two or three words are enough.</FieldError>
        </Field>
        <CardActions>
          <Button type="submit" variant="solid">
            Send
          </Button>
        </CardActions>
      </Card>
    </form>
  )
}
