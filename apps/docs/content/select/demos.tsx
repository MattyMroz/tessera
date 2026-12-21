'use client'

import { Card } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { Select, SelectContent, SelectGroup, SelectGroupLabel, SelectItem, SelectSeparator, SelectTrigger } from '@mattymroz/tessera/select'
import { Text } from '@mattymroz/tessera/text'
import Link from 'lucide-react/icons/link'
import Lock from 'lucide-react/icons/lock'
import Users from 'lucide-react/icons/users'
import { useState } from 'react'

const FONTS = { inter: 'Inter', lora: 'Lora', plex: 'Plex Sans', roboto: 'Roboto', cascadia: 'Cascadia Code' }
const LANGUAGES = { en: 'English', ja: 'Japanese', ko: 'Korean', zh: 'Traditional Chinese' }
const MODELS = { opus: 'Opus 5.5', sonnet: 'Sonnet 5', haiku: 'Haiku 4.5', qwen: 'Qwen 3.5' }
const ACCESS = { me: 'Only me', team: 'My team', link: 'Anyone with the link' }

export function Preview() {
  return (
    <>
      <Select defaultValue="roboto">
        <SelectTrigger variant="soft" aria-label="Font" placeholder="Font" labels={FONTS} />
        <SelectContent>
          {Object.entries(FONTS).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select defaultValue="team">
        <SelectTrigger variant="outline" aria-label="Who can see it" placeholder="Who can see it" labels={ACCESS} />
        <SelectContent>
          <SelectItem value="me" icon={<Lock />}>
            Only me
          </SelectItem>
          <SelectItem value="team" icon={<Users />}>
            My team
          </SelectItem>
          <SelectItem value="link" icon={<Link />}>
            Anyone with the link
          </SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger variant="raised" aria-label="Language" placeholder="Pick a language" labels={LANGUAGES} />
        <SelectContent>
          {Object.entries(LANGUAGES).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  )
}

export function OverTrigger() {
  return (
    <Select defaultValue="roboto">
      <SelectTrigger variant="soft" aria-label="Font" placeholder="Font" labels={FONTS} />
      <SelectContent align="trigger">
        {Object.entries(FONTS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function Below() {
  return (
    <Select defaultValue="roboto">
      <SelectTrigger variant="soft" aria-label="Font" placeholder="Font" labels={FONTS} />
      <SelectContent align="bottom">
        {Object.entries(FONTS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function Above() {
  return (
    <Select defaultValue="roboto">
      <SelectTrigger variant="soft" aria-label="Font" placeholder="Font" labels={FONTS} />
      <SelectContent align="top">
        {Object.entries(FONTS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function Dot() {
  return (
    <Select defaultValue="roboto">
      <SelectTrigger variant="soft" aria-label="Font" placeholder="Font" labels={FONTS} />
      <SelectContent mark="dot">
        {Object.entries(FONTS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function Groups() {
  return (
    <Select defaultValue="sonnet">
      <SelectTrigger variant="soft" aria-label="Model" placeholder="Model" labels={MODELS} />
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>Cloud</SelectGroupLabel>
          <SelectItem value="opus" trail="$0.0126">
            Opus 5.5
          </SelectItem>
          <SelectItem value="sonnet" trail="$0.0048">
            Sonnet 5
          </SelectItem>
          <SelectItem value="haiku" trail="$0.0007">
            Haiku 4.5
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>This computer</SelectGroupLabel>
          <SelectItem value="qwen" trail="Free">
            Qwen 3.5
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export function Controlled() {
  const [language, setLanguage] = useState<string | null>('ja')
  return (
    <div className="flex items-center gap-group">
      <Text>Translate from</Text>
      <Select value={language} onValueChange={setLanguage}>
        <SelectTrigger variant="outline" aria-label="Source language" placeholder="Language" labels={LANGUAGES} />
        <SelectContent>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="ja">Japanese</SelectItem>
          <SelectItem value="ko">Korean</SelectItem>
          <SelectItem value="zh" disabled>
            Traditional Chinese
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

export function InField() {
  return (
    <div className="w-full max-w-72">
      <Card container>
        <Field>
          <FieldLabel>Font</FieldLabel>
          <FieldDescription>Used in every speech bubble.</FieldDescription>
          <Select defaultValue="lora">
            <SelectTrigger variant="soft" placeholder="Font" labels={FONTS} />
            <SelectContent>
              {Object.entries(FONTS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </Card>
    </div>
  )
}
