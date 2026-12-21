'use client'

import { Button } from '@mattymroz/tessera/button'
import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import Eye from 'lucide-react/icons/eye'
import EyeOff from 'lucide-react/icons/eye-off'
import Mail from 'lucide-react/icons/mail'
import Search from 'lucide-react/icons/search'
import X from 'lucide-react/icons/x'
import { useRef, useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export function Preview() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-card">
      <Input aria-label="Search" placeholder="Search" start={<Search />} end={<Kbd size="sm" keys={['Ctrl', 'K']} />} />
      <Input aria-label="Name" defaultValue="Anna Nowak" />
      <Input aria-label="E-mail" type="email" placeholder="anna@example.com" start={<Mail />} />
    </div>
  )
}

export function Plain() {
  return (
    <div className="grid w-full max-w-64">
      <Input aria-label="Name" defaultValue="Anna Nowak" />
    </div>
  )
}

export function Icon() {
  return (
    <div className="grid w-full max-w-64">
      <Input aria-label="E-mail" type="email" defaultValue="anna@example.com" start={<Mail />} />
    </div>
  )
}

export function Action() {
  const [shown, setShown] = useState(false)
  return (
    <div className="grid w-full max-w-64">
      <Input
        aria-label="Password"
        type={shown ? 'text' : 'password'}
        defaultValue="green-lamp-42"
        end={<Button size="sm" aria-label={shown ? 'Hide the password' : 'Show the password'} icon={shown ? <EyeOff /> : <Eye />} onClick={() => setShown(!shown)} />}
      />
    </div>
  )
}

export function Clear() {
  const field = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('chapter 12')
  const clear = () => {
    setQuery('')
    field.current?.focus()
  }
  return (
    <div className="grid w-full max-w-64">
      <Input
        ref={field}
        aria-label="Search"
        placeholder="Search"
        value={query}
        onValueChange={setQuery}
        start={<Search />}
        end={query ? <Button size="sm" aria-label="Clear" icon={<X />} onClick={clear} /> : undefined}
      />
    </div>
  )
}

export function Invite() {
  return (
    <form noValidate className="flex w-full max-w-80 gap-group" onSubmit={(event) => event.preventDefault()}>
      <div className="grid flex-1">
        <Input aria-label="E-mail to invite" type="email" placeholder="anna@example.com" />
      </div>
      <Button type="submit" variant="solid">
        Invite
      </Button>
    </form>
  )
}

export function States() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-group">
      <Input aria-label="E-mail" defaultValue="anna@" aria-invalid />
      <Input aria-label="Project folder" defaultValue="D:/projects/atlas" readOnly />
      <Input aria-label="Owner" defaultValue="Anna Nowak" disabled />
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-group">
      {SIZES.map((size) => (
        <Input key={size} size={size} aria-label={`Search, ${size}`} placeholder={size} start={<Search />} />
      ))}
    </div>
  )
}
