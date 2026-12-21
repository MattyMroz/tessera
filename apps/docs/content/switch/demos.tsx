'use client'

import { Card } from '@mattymroz/tessera/card'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export function Preview() {
  return (
    <div className="w-full max-w-64">
      <Card>
        <label className="flex items-center justify-between">
          <Text variant="label">New chapters</Text>
          <Switch defaultChecked />
        </label>
        <label className="flex items-center justify-between">
          <Text variant="label">Comments</Text>
          <Switch defaultChecked />
        </label>
        <label className="flex items-center justify-between">
          <Text variant="label">Weekly summary</Text>
          <Switch />
        </label>
      </Card>
    </div>
  )
}

export function End() {
  return (
    <div className="flex w-full max-w-56 flex-col gap-group">
      <label className="flex items-center justify-between">
        <Text variant="label">New chapters</Text>
        <Switch defaultChecked />
      </label>
      <label className="flex items-center justify-between">
        <Text variant="label">Comments</Text>
        <Switch />
      </label>
    </div>
  )
}

export function Start() {
  return (
    <div className="flex flex-col gap-group">
      <Switch defaultChecked>New chapters</Switch>
      <Switch>Comments</Switch>
    </div>
  )
}

export function Alone() {
  return (
    <>
      <Switch aria-label="Notify about new chapters" defaultChecked />
      <Switch aria-label="Notify about comments" />
    </>
  )
}

export function Controlled() {
  const [quiet, setQuiet] = useState(true)
  return (
    <div className="w-full max-w-64">
      <Card>
        <label className="flex items-center justify-between">
          <Text variant="label">Quiet hours</Text>
          <Switch checked={quiet} onCheckedChange={setQuiet} />
        </label>
        <Text as="p" variant="description">
          {quiet ? 'No sounds from 22:00 to 7:00.' : 'Sounds at any time of the day.'}
        </Text>
      </Card>
    </div>
  )
}

export function States() {
  return (
    <>
      <Switch>Off</Switch>
      <Switch defaultChecked>On</Switch>
      <Switch disabled>Off, disabled</Switch>
      <Switch defaultChecked disabled>
        On, disabled
      </Switch>
    </>
  )
}

export function Sizes() {
  return SIZES.map((size) => (
    <Switch key={size} size={size} defaultChecked>
      {size}
    </Switch>
  ))
}
