'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { DescriptionItem, DescriptionList } from '@mattymroz/tessera/description-list'
import { Link } from '@mattymroz/tessera/link'
import { StatusDot } from '@mattymroz/tessera/status-dot'

export function Preview() {
  return (
    <div className="w-full max-w-120">
      <Card>
        <CardHeader level={3} title="Winter, chapter 12" />
        <DescriptionList>
          <DescriptionItem label="Pages">38</DescriptionItem>
          <DescriptionItem label="Translator">Ada Lovelace</DescriptionItem>
          <DescriptionItem label="State">
            <StatusDot variant="live">Cleaning pages</StatusDot>
          </DescriptionItem>
          <DescriptionItem label="Source">
            <Link href="#source">winter-12.zip, 214 MB</Link>
          </DescriptionItem>
          <DescriptionItem label="Note">The seal on page 7 has already been broken, so the letter was read before.</DescriptionItem>
        </DescriptionList>
      </Card>
    </div>
  )
}

export function Columns() {
  return (
    <DescriptionList>
      <DescriptionItem label="Pages">38</DescriptionItem>
      <DescriptionItem label="Translator">Ada Lovelace</DescriptionItem>
      <DescriptionItem label="Changed">Yesterday, 14:20</DescriptionItem>
    </DescriptionList>
  )
}

export function Ends() {
  return (
    <DescriptionList layout="ends">
      <DescriptionItem label="38 pages">€ 47.50</DescriptionItem>
      <DescriptionItem label="Lettering">€ 12.00</DescriptionItem>
      <DescriptionItem label="Together">€ 59.50</DescriptionItem>
    </DescriptionList>
  )
}

export function Stacked() {
  return (
    <DescriptionList layout="stacked">
      <DescriptionItem label="Pages">38</DescriptionItem>
      <DescriptionItem label="Size">214 MB</DescriptionItem>
      <DescriptionItem label="Changed">Yesterday</DescriptionItem>
    </DescriptionList>
  )
}
