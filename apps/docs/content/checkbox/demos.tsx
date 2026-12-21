'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions } from '@mattymroz/tessera/card'
import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Field, FieldError } from '@mattymroz/tessera/field'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'

const FILES = ['Cover', 'Pages', 'Notes']
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export function Preview() {
  return (
    <Card>
      <CheckboxGroup aria-label="Files to export" allValues={['cover', 'pages', 'notes', 'fonts']} defaultValue={['cover', 'pages']}>
        <Checkbox parent>All files</Checkbox>
        <div className="flex flex-col gap-card-small pl-6">
          <Checkbox value="cover">Cover</Checkbox>
          <Checkbox value="pages">Translated pages</Checkbox>
          <Checkbox value="notes">Notes for the reader</Checkbox>
          <Checkbox value="fonts">Fonts</Checkbox>
        </div>
      </CheckboxGroup>
    </Card>
  )
}

export function After() {
  return (
    <CheckboxGroup aria-label="Files" defaultValue={['Cover', 'Pages']}>
      {FILES.map((file) => (
        <Checkbox key={file} value={file}>
          {file}
        </Checkbox>
      ))}
    </CheckboxGroup>
  )
}

export function Before() {
  return (
    <div className="w-full max-w-48">
      <CheckboxGroup aria-label="Files" defaultValue={['Cover', 'Pages']}>
        {FILES.map((file) => (
          <label key={file} className="flex items-center justify-between">
            <Text variant="label">{file}</Text>
            <Checkbox value={file} />
          </label>
        ))}
      </CheckboxGroup>
    </div>
  )
}

export function Parent() {
  return (
    <CheckboxGroup aria-label="Files" allValues={FILES} defaultValue={['Cover', 'Pages']}>
      <Checkbox parent>All files</Checkbox>
      <div className="flex flex-col gap-card-small pl-6">
        {FILES.map((file) => (
          <Checkbox key={file} value={file}>
            {file}
          </Checkbox>
        ))}
      </div>
    </CheckboxGroup>
  )
}

export function Controlled() {
  const [chosen, setChosen] = useState(['Cover', 'Pages'])
  return (
    <div className="w-full max-w-64">
      <Card>
        <CheckboxGroup aria-label="Files" allValues={FILES} value={chosen} onValueChange={setChosen}>
          <Checkbox parent>All files</Checkbox>
          {FILES.map((file) => (
            <Checkbox key={file} value={file}>
              {file}
            </Checkbox>
          ))}
        </CheckboxGroup>
        <CardActions>
          <Button variant="solid" disabled={chosen.length === 0}>
            {`Export ${chosen.length}`}
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Consent() {
  const field = useRef<{ validate: () => void }>(null)
  return (
    <form
      noValidate
      className="w-full max-w-72"
      onSubmit={(event) => {
        event.preventDefault()
        field.current?.validate()
      }}
    >
      <Card container>
        <Field actionsRef={field}>
          <Checkbox required>I have read the terms</Checkbox>
          <FieldError>Read and accept the terms to go on.</FieldError>
        </Field>
        <CardActions>
          <Button type="submit" variant="solid">
            Create an account
          </Button>
        </CardActions>
      </Card>
    </form>
  )
}

export function States() {
  return (
    <>
      <Checkbox>Off</Checkbox>
      <Checkbox defaultChecked>On</Checkbox>
      <Checkbox indeterminate>Mixed</Checkbox>
      <Checkbox aria-invalid>Required</Checkbox>
      <Checkbox defaultChecked disabled>
        Disabled
      </Checkbox>
    </>
  )
}

export function Sizes() {
  return SIZES.map((size) => (
    <Checkbox key={size} size={size} defaultChecked>
      {size}
    </Checkbox>
  ))
}
