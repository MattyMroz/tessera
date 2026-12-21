'use client'

import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '@mattymroz/tessera/combobox'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { Text } from '@mattymroz/tessera/text'
import Cloud from 'lucide-react/icons/cloud'
import Laptop from 'lucide-react/icons/laptop'
import Search from 'lucide-react/icons/search'
import { useState } from 'react'

const LANGUAGES = [
  { value: 'ar', label: 'Arabic' },
  { value: 'zh', label: 'Chinese' },
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'id', label: 'Indonesian' },
  { value: 'it', label: 'Italian' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'pl', label: 'Polish' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'es', label: 'Spanish' },
  { value: 'tr', label: 'Turkish' },
  { value: 'vi', label: 'Vietnamese' },
]

const MODELS = [
  { value: 'opus', label: 'Opus 5.5', price: '$0.0126', local: false },
  { value: 'sol', label: 'GPT-6.1 Sol', price: '$0.0048', local: false },
  { value: 'haiku', label: 'Haiku 4.5', price: '$0.0007', local: false },
  { value: 'qwen', label: 'Qwen 3.5 9B', price: 'Free', local: true },
  { value: 'gemma', label: 'Gemma 4 12B', price: 'Free', local: true },
]

export function Preview() {
  return (
    <div className="w-64 max-w-full">
      <Combobox options={LANGUAGES} defaultValue="ja">
        <ComboboxInput aria-label="Language" placeholder="Find a language" clearLabel="Clear the language" />
        <ComboboxContent empty="No such language" />
      </Combobox>
    </div>
  )
}

export function Chevron() {
  return (
    <div className="w-56">
      <Combobox options={LANGUAGES} defaultValue="ja">
        <ComboboxInput aria-label="Language" placeholder="Find a language" clearLabel="Clear the language" />
        <ComboboxContent empty="No such language" />
      </Combobox>
    </div>
  )
}

export function Lens() {
  return (
    <div className="w-56">
      <Combobox options={LANGUAGES}>
        <ComboboxInput aria-label="Language" placeholder="Find a language" start={<Search />} chevron={false} clearLabel="Clear the language" />
        <ComboboxContent empty="No such language" />
      </Combobox>
    </div>
  )
}

export function Dot() {
  return (
    <div className="w-56">
      <Combobox options={LANGUAGES} defaultValue="ko">
        <ComboboxInput aria-label="Language" placeholder="Find a language" />
        <ComboboxContent mark="dot" empty="No such language" />
      </Combobox>
    </div>
  )
}

export function Rows() {
  return (
    <div className="w-64">
      <Combobox options={MODELS} defaultValue="haiku">
        <ComboboxInput aria-label="Model" placeholder="Find a model" clearLabel="Clear the model" />
        <ComboboxContent empty="No such model">
          {({ value, label, price, local }: (typeof MODELS)[number]) => (
            <ComboboxItem key={value} value={value} icon={local ? <Laptop /> : <Cloud />} trail={price}>
              {label}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export function Labelled() {
  return (
    <div className="w-80 max-w-full">
      <Field>
        <FieldLabel>Translate from</FieldLabel>
        <FieldDescription>The language of the pages.</FieldDescription>
        <Combobox options={LANGUAGES} defaultValue="ja">
          <ComboboxInput placeholder="Find a language" />
          <ComboboxContent empty="No such language" />
        </Combobox>
      </Field>
    </div>
  )
}

export function Controlled() {
  const [language, setLanguage] = useState<string | null>('ko')
  return (
    <div className="flex w-64 flex-col gap-group">
      <Combobox options={LANGUAGES} value={language} onValueChange={setLanguage}>
        <ComboboxInput aria-label="Language" placeholder="Find a language" clearLabel="Clear the language" />
        <ComboboxContent empty="No such language" />
      </Combobox>
      <Text variant="description">The page holds {language ?? 'nothing'}</Text>
    </div>
  )
}
