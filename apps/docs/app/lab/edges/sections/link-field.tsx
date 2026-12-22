'use client'

import { Button } from '@mattymroz/tessera/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { LinkField, type LinkFieldLabels, type LinkPage } from '@mattymroz/tessera/link-field'
import { Edge, LONG } from '../edge'

const LABELS: LinkFieldLabels = {
  paste: 'Paste',
  confirm: 'Add the link',
  wrong: 'This is not an address of a page.',
  open: 'opens in a new tab',
  copy: 'Copy the address',
  copied: 'Copied',
  notCopied: 'Not copied',
  remove: 'Remove the link',
}
const FIELD = { labels: LABELS, placeholder: 'Paste or type a link' } as const
const ADDRESS = 'https://northfold.studio/journal/2026/on-quiet-interfaces'
const FAR = `https://${'a-very-long-name-of-a-place'.repeat(3)}.example/${'folder/'.repeat(12)}`
const PAGE: LinkPage = { title: 'On quiet interfaces', description: 'What stays when nothing asks for attention.' }
const LONG_PAGE: LinkPage = { title: `${LONG}, ${LONG}`, description: `${LONG}. ${LONG}. ${LONG}.`, image: 'data:,missing' }

export function LinkFieldEdge() {
  return (
    <Edge data-edge-component="link-field" title="Link field">
      <LinkField {...FIELD} size="xs" aria-label="Extra small" defaultValue={ADDRESS} />
      <LinkField {...FIELD} size="sm" aria-label="Small" defaultValue={ADDRESS} />
      <LinkField {...FIELD} size="md" aria-label="Medium" defaultValue={ADDRESS} />
      <LinkField {...FIELD} aria-label="Large" defaultValue={ADDRESS} />
      <LinkField {...FIELD} size="xl" aria-label="Extra large" defaultValue={ADDRESS} />
      <LinkField {...FIELD} aria-label="With a title" defaultValue={ADDRESS} page={PAGE} />
      <LinkField {...FIELD} aria-label="Shortest" defaultValue="x.pl" />
      <LinkField {...FIELD} aria-label="Longest" defaultValue={FAR} />
      <LinkField {...FIELD} aria-label="Empty" />
      <LinkField {...FIELD} aria-label="A long placeholder" placeholder={LONG} />
      <LinkField {...FIELD} aria-label="Waiting" defaultValue={ADDRESS} loading="Looking at the page" />
      <LinkField {...FIELD} aria-label="Read only" defaultValue={ADDRESS} readOnly />
      <LinkField {...FIELD} aria-label="Off" defaultValue={ADDRESS} disabled />
      <LinkField {...FIELD} aria-label="Not an address" defaultValue="northfold" aria-invalid />
      <LinkField {...FIELD} variant="pill" aria-label="A pill" defaultValue={ADDRESS} />
      <LinkField {...FIELD} variant="pill" aria-label="An empty pill" placeholder="Add a link" />
      <LinkField {...FIELD} variant="pill" aria-label="A long pill" defaultValue={FAR} />
      <div className="grid w-full">
        <LinkField {...FIELD} variant="card" aria-label="A card" defaultValue={ADDRESS} page={PAGE} />
      </div>
      <div className="grid w-full">
        <LinkField {...FIELD} variant="card" aria-label="A long card" defaultValue={FAR} page={LONG_PAGE} />
      </div>
      <div className="grid w-full">
        <LinkField {...FIELD} variant="card" aria-label="A card that waits" defaultValue={ADDRESS} loading="Looking at the page" />
      </div>
      <div dir="rtl">
        <LinkField {...FIELD} aria-label="From the right" defaultValue={ADDRESS} />
      </div>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <LinkField {...FIELD} defaultValue="northfold" />
        <FieldError match>{LONG}</FieldError>
      </Field>
      <Button variant="soft">Beside it</Button>
    </Edge>
  )
}
