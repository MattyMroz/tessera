'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Input } from '@mattymroz/tessera/input'
import { Separator } from '@mattymroz/tessera/separator'
import { Text } from '@mattymroz/tessera/text'
import Bold from 'lucide-react/icons/bold'
import Italic from 'lucide-react/icons/italic'
import Link from 'lucide-react/icons/link'
import Redo from 'lucide-react/icons/redo'
import Undo from 'lucide-react/icons/undo'

export function Preview() {
  return (
    <div className="w-full max-w-72">
      <Card>
        <div className="flex flex-col gap-group">
          <Button variant="solid">Continue with Google</Button>
          <Separator>or</Separator>
          <Input type="email" aria-label="Email" placeholder="you@example.com" />
          <Button variant="soft">Continue with email</Button>
        </div>
      </Card>
    </div>
  )
}

export function Line() {
  return (
    <div className="flex w-full max-w-56 flex-col gap-group">
      <Text>Chapter 12</Text>
      <Separator />
      <Text>Chapter 13</Text>
    </div>
  )
}

export function Labelled() {
  return (
    <div className="flex w-full max-w-56 flex-col gap-group">
      <Text>Chapter 12</Text>
      <Separator>Volume 3</Separator>
      <Text>Chapter 13</Text>
    </div>
  )
}

export function Vertical() {
  return (
    <div className="flex items-center gap-group">
      <Text>24 pages</Text>
      <Separator orientation="vertical" />
      <Text>Japanese</Text>
      <Separator orientation="vertical" />
      <Text>Draft</Text>
    </div>
  )
}

export function Tools() {
  return (
    <Card>
      <div role="group" aria-label="Text tools" className="flex items-center gap-inset">
        <Button aria-label="Undo" icon={<Undo />} />
        <Button aria-label="Redo" icon={<Redo />} />
        <Separator orientation="vertical" />
        <Button aria-label="Bold" icon={<Bold />} />
        <Button aria-label="Italic" icon={<Italic />} />
        <Separator orientation="vertical" />
        <Button aria-label="Link" icon={<Link />} />
      </div>
    </Card>
  )
}

export function Columns() {
  return (
    <div className="flex w-full max-w-80 gap-card">
      <div className="flex-1">
        <Text as="p">The original on the left, as it was scanned.</Text>
      </div>
      <Separator orientation="vertical" />
      <div className="flex-1">
        <Text as="p">The translation on the right, line by line.</Text>
      </div>
    </div>
  )
}
