'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { Input } from '@mattymroz/tessera/input'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { Select } from '@mattymroz/tessera/select'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useRef, useState, type SyntheticEvent } from 'react'

const LANGUAGES = [
  { id: 'en', title: 'English' },
  { id: 'pl', title: 'Polish' },
]

type Values = {
  readonly title: string
  readonly subtitle: string
  readonly language: string
  readonly news: boolean
  readonly quiet: boolean
  readonly topics: readonly string[]
  readonly plan: string
  readonly rhythm: string
  readonly volume: number
}

const START: Values = { title: 'Night train', subtitle: 'One', language: 'en', news: true, quiet: true, topics: ['art'], plan: 'solo', rhythm: 'day', volume: 40 }

const TOPICS = [
  <Checkbox key="art" name="topic" value="art">
    Art
  </Checkbox>,
  <Checkbox key="music" name="topic" value="music">
    Music
  </Checkbox>,
]

const PLANS = [
  <Radio key="solo" value="solo">
    Solo
  </Radio>,
  <Radio key="team" value="team">
    Team
  </Radio>,
]

const RHYTHMS = [
  <ToggleGroupItem key="day" value="day">
    Day
  </ToggleGroupItem>,
  <ToggleGroupItem key="week" value="week">
    Week
  </ToggleGroupItem>,
]

export function OwnValues() {
  const [isRefused, setRefused] = useState(false)
  return (
    <Group as="form" axis="column" onReset={(event: SyntheticEvent) => isRefused && event.preventDefault()}>
      <Input label="Title" name="title" defaultValue={START.title} />
      <InlineEdit label="Subtitle" name="subtitle" defaultValue={START.subtitle} />
      <Select label="Language" name="language" items={LANGUAGES} placeholder="Choose" defaultValue={START.language} />
      <Checkbox name="news" value="yes" defaultChecked>
        News
      </Checkbox>
      <Switch name="quiet" value="yes" defaultChecked>
        Quiet
      </Switch>
      <CheckboxGroup label="Topics" defaultChosenItems={START.topics}>
        {TOPICS}
      </CheckboxGroup>
      <RadioGroup label="Plan" name="plan" defaultValue={START.plan}>
        {PLANS}
      </RadioGroup>
      <ToggleGroup label="Rhythm" name="rhythm" defaultValue={START.rhythm}>
        {RHYTHMS}
      </ToggleGroup>
      <Slider label="Volume" name="volume" defaultValue={START.volume} />
      <Group>
        <Button type="reset">Reset</Button>
        <Button variant="soft" onClick={() => setRefused(true)}>
          Refuse
        </Button>
      </Group>
    </Group>
  )
}

export function LedValues() {
  const [values, setValues] = useState(START)
  const [told, setTold] = useState(0)
  const change = (next: Partial<Values>): void => {
    setTold((times) => times + 1)
    setValues((now) => ({ ...now, ...next }))
  }
  return (
    <Group as="form" axis="column">
      <Input label="Title" name="title" value={values.title} onValueChange={(title) => change({ title })} />
      <InlineEdit label="Subtitle" name="subtitle" value={values.subtitle} onValueChange={(subtitle) => change({ subtitle })} />
      <Select label="Language" name="language" items={LANGUAGES} placeholder="Choose" value={values.language} onValueChange={(language) => change({ language })} />
      <Checkbox name="news" value="yes" checked={values.news} onCheckedChange={(news) => change({ news })}>
        News
      </Checkbox>
      <Switch name="quiet" value="yes" checked={values.quiet} onCheckedChange={(quiet) => change({ quiet })}>
        Quiet
      </Switch>
      <CheckboxGroup label="Topics" chosenItems={values.topics} onChosenItemsChange={(topics) => change({ topics })}>
        {TOPICS}
      </CheckboxGroup>
      <RadioGroup label="Plan" name="plan" value={values.plan} onValueChange={(plan) => change({ plan })}>
        {PLANS}
      </RadioGroup>
      <ToggleGroup label="Rhythm" name="rhythm" value={values.rhythm} onValueChange={(rhythm) => change({ rhythm })}>
        {RHYTHMS}
      </ToggleGroup>
      <Slider label="Volume" name="volume" value={values.volume} onValueChange={(volume) => change({ volume })} />
      <Group>
        <Button type="reset" onClick={() => setValues(START)}>
          Reset
        </Button>
        <Text>{`Told ${told} times`}</Text>
      </Group>
    </Group>
  )
}

export function Choices() {
  const [items, setItems] = useState(LANGUAGES)
  const language = useRef<HTMLButtonElement>(null)
  return (
    <Group as="form" axis="column">
      <Select ref={language} id="language" data-kept="yes" label="Language" name="language" items={items} placeholder="Choose" defaultValue="pl" required />
      <Select label="City" items={[]} placeholder="Choose" empty="No city yet" />
      <Select label="Street" items={[]} placeholder="Choose" />
      <Group>
        <Button onClick={() => setItems(LANGUAGES.slice(0, 1))}>Shorten</Button>
        <Button onClick={() => language.current?.focus()}>Save</Button>
      </Group>
    </Group>
  )
}

export function Cleared() {
  const [plan, setPlan] = useState<'solo' | 'team' | null>('solo')
  const [rhythm, setRhythm] = useState<'day' | 'week' | null>(null)
  const clear = (): void => {
    setPlan(null)
    setRhythm(null)
  }
  return (
    <Group axis="column">
      <RadioGroup label="Plan" value={plan} onValueChange={setPlan}>
        {PLANS}
      </RadioGroup>
      <ToggleGroup label="Rhythm" value={rhythm} onValueChange={setRhythm}>
        {RHYTHMS}
      </ToggleGroup>
      <Button onClick={clear}>Clear</Button>
    </Group>
  )
}

export function Mistakes() {
  return (
    <Group as="form" axis="column">
      <Field label="Page" hint="Only letters." validate={(page) => (/^[a-z]*$/.test(String(page)) ? null : 'It has a digit.')}>
        <Input name="page" defaultValue="cover" />
      </Field>
      <Field label="Email" validate={() => null}>
        <Input name="email" type="email" required />
      </Field>
      <Button type="reset">Reset</Button>
    </Group>
  )
}
