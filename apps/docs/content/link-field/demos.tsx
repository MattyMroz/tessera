'use client'

import { Card } from '@mattymroz/tessera/card'
import { DurationField } from '@mattymroz/tessera/duration-field'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { LinkField, type LinkPage } from '@mattymroz/tessera/link-field'
import { PasswordField } from '@mattymroz/tessera/password-field'
import { useState } from 'react'

const LABELS = {
  paste: 'Paste',
  confirm: 'Add the link',
  wrong: 'Write an address of a page, such as example.com.',
  open: 'opens in a new tab',
  copy: 'Copy the address',
  copied: 'Copied',
  notCopied: 'Not copied',
  remove: 'Remove the link',
}
const ANSWER_TIME = 1200
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' rx='4' fill='%23232327'/%3E%3Cpath d='M3 6c2-2 3 2 5 0s3 2 5 0M3 10c2-2 3 2 5 0s3 2 5 0' fill='none' stroke='%23fff' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E"
const LAKE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23d4d4da' d='M0 0h320v180H0z'/%3E%3Ccircle cx='236' cy='46' r='20' fill='%23f6f6f8'/%3E%3Cpath fill='%2386868f' d='m0 108 84-70 46 42 34-28 92 56z'/%3E%3Cpath fill='%233c3c43' d='M0 108h320v72H0z'/%3E%3Cpath fill='none' stroke='%23a6a6af' stroke-width='3' stroke-linecap='round' d='M40 128h70m30 0h110M20 146h120m40 0h60M70 164h150'/%3E%3C/svg%3E"
const EPISODE: LinkPage = { icon: ICON, title: 'Listening to lakes', description: 'A field recordist spends a winter under the ice and explains what a frozen lake sounds like.', image: LAKE }

export function Preview() {
  const [call, setCall] = useState('https://calls.example/printer-tuesday')
  return (
    <div className="w-88 max-w-full">
      <Card container>
        <Field>
          <FieldLabel>Link to the call</FieldLabel>
          <FieldDescription>Paste it, write it or drop it here.</FieldDescription>
          <LinkField labels={LABELS} placeholder="Paste or type a link" required value={call} onValueChange={setCall} />
          <FieldError />
        </Field>
        <Field>
          <FieldLabel>Password of the call</FieldLabel>
          <PasswordField showLabel="Show the password" capsLockLabel="Caps Lock is on" defaultValue="quiet-harbour" />
        </Field>
        <Field>
          <FieldLabel>Length</FieldLabel>
          <DurationField locale="en" defaultValue={2700} />
        </Field>
      </Card>
    </div>
  )
}

export function Chip() {
  return (
    <div className="w-full max-w-72">
      <LinkField aria-label="Source" labels={LABELS} placeholder="Paste or type a link" defaultValue="https://northfold.studio/journal/on-quiet-interfaces" />
    </div>
  )
}

export function Pill() {
  return <LinkField variant="pill" aria-label="Source" labels={LABELS} placeholder="Add a link" defaultValue="https://northfold.studio/journal/on-quiet-interfaces" />
}

export function WithPage() {
  return (
    <div className="w-full max-w-72">
      <LinkField variant="card" aria-label="Episode" labels={LABELS} placeholder="Paste or type a link" defaultValue="https://stillwater.example/episodes/112" page={EPISODE} />
    </div>
  )
}

export function Reading() {
  const [address, setAddress] = useState('')
  const [page, setPage] = useState<LinkPage>()
  const look = (next: string) => {
    setAddress(next)
    setPage(undefined)
    if (next !== '') setTimeout(() => setPage(EPISODE), ANSWER_TIME)
  }
  return (
    <div className="w-72 max-w-full">
      <LinkField
        variant="card"
        aria-label="Episode"
        labels={LABELS}
        placeholder="Paste or type a link"
        value={address}
        onValueChange={look}
        page={page}
        loading={address !== '' && page === undefined ? 'Reading the page' : undefined}
      />
    </div>
  )
}

export function Sources() {
  const [links, setLinks] = useState(['https://northfold.studio/journal', 'https://tide.example/tables/2026', 'https://a-lighthouse-keeper-with-a-very-long-name.example'])
  const change = (index: number, address: string) => setLinks(links.map((link, place) => (place === index ? address : link)).filter((link) => link !== ''))
  return (
    <div className="flex w-96 max-w-full flex-wrap gap-group">
      {links.map((link, index) => (
        <LinkField key={link} variant="pill" aria-label={`Source ${index + 1}`} labels={LABELS} placeholder="Add a link" value={link} onValueChange={(address) => change(index, address)} />
      ))}
      <LinkField key={links.length} variant="pill" aria-label="New source" labels={LABELS} placeholder="Add a link" onValueChange={(address) => setLinks([...links, address])} />
    </div>
  )
}

export function Wrong() {
  return (
    <div className="@container w-72 max-w-full">
      <Field>
        <FieldLabel>Portfolio</FieldLabel>
        <FieldDescription>Write northfold and press Enter.</FieldDescription>
        <LinkField labels={LABELS} placeholder="Paste or type a link" />
        <FieldError />
      </Field>
    </div>
  )
}

export function States() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-group">
      <LinkField aria-label="Empty" labels={LABELS} placeholder="Paste or type a link" />
      <LinkField aria-label="With a title" labels={LABELS} placeholder="Paste or type a link" defaultValue="https://stillwater.example/episodes/112" page={{ icon: ICON, title: 'Listening to lakes' }} />
      <LinkField aria-label="Waiting" labels={LABELS} placeholder="Paste or type a link" defaultValue="https://tide.example/tables" loading="Reading the page" />
      <LinkField aria-label="Only to read" labels={LABELS} placeholder="Paste or type a link" defaultValue="https://tide.example/tables" readOnly />
      <LinkField aria-label="Off" labels={LABELS} placeholder="Paste or type a link" defaultValue="https://tide.example/tables" disabled />
    </div>
  )
}
