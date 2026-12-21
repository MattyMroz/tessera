'use client'

import { Button } from '@mattymroz/tessera/button'
import { Input } from '@mattymroz/tessera/input'
import { Spinner } from '@mattymroz/tessera/spinner'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const SAVING = 1500

export function Preview() {
  return (
    <div className="flex w-56 flex-col items-center gap-8">
      <Spinner size="xl" aria-label="Loading the chapter" />
      <Text variant="description">
        <span className="flex items-center gap-inset">
          <Spinner size="md" aria-hidden />
          Saving changes
        </span>
      </Text>
      <Input aria-label="User name" defaultValue="ada" end={<Spinner aria-label="Checking the name" />} />
    </div>
  )
}

export function Arc() {
  return SIZES.map((size) => <Spinner key={size} size={size} aria-label="Loading" />)
}

export function Ring() {
  return SIZES.map((size) => <Spinner key={size} size={size} variant="ring" aria-label="Loading" />)
}

export function WithText() {
  return (
    <Text variant="description">
      <span className="flex items-center gap-inset">
        <Spinner size="md" aria-hidden />
        Saving changes
      </span>
    </Text>
  )
}

export function BusyButton() {
  const [busy, setBusy] = useState(false)
  const save = () => {
    setBusy(true)
    window.setTimeout(() => setBusy(false), SAVING)
  }
  return (
    <Button variant="solid" busy={busy} onClick={save}>
      Save changes
    </Button>
  )
}
