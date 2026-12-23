'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { useState } from 'react'

const TOPICS = ['New chapters', 'Replies', 'App updates'] as const

export function Preview() {
  return (
    <Card title="Notifications" actions={<Button>Save</Button>}>
      <Field label="Notify me about">
        <CheckboxGroup defaultChosenItems={['New chapters', 'Replies']}>
          {TOPICS.map((topic) => (
            <Checkbox key={topic} value={topic}>
              {topic}
            </Checkbox>
          ))}
        </CheckboxGroup>
      </Field>
    </Card>
  )
}

export function InRow() {
  return <Checkbox defaultChecked>Remember me</Checkbox>
}

export function AllOfThem() {
  const [chosen, choose] = useState<readonly string[]>(['Replies'])
  const isEvery = chosen.length === TOPICS.length
  return (
    <CheckboxGroup label="Topics" chosenItems={chosen} onChosenItemsChange={choose}>
      <Checkbox checked={isEvery} mixed={!isEvery && chosen.length > 0} onCheckedChange={(checked) => choose(checked ? TOPICS : [])}>
        Everything
      </Checkbox>
      {TOPICS.map((topic) => (
        <Checkbox key={topic} value={topic}>
          {topic}
        </Checkbox>
      ))}
    </CheckboxGroup>
  )
}

export function Described() {
  return (
    <Group axis="column">
      <Checkbox defaultChecked description="They see every page, also the ones that are not finished.">
        Let editors in
      </Checkbox>
      <Checkbox description="You can take it back at any time.">Share the glossary</Checkbox>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Group gap="stack">
        <Checkbox label="Empty" />
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Mixed" mixed />
        <Checkbox label="Off" disabled />
        <Checkbox label="Checked and off" defaultChecked disabled />
      </Group>
      <Checkbox disabled defaultChecked description="The owner decides about it.">
        Off with a description
      </Checkbox>
      <Checkbox>I have read the terms, the notes to the terms and the changes to the notes, and I agree to all of them as they stand today</Checkbox>
    </Group>
  )
}
