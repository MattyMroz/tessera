'use client'

import { Breadcrumb, BreadcrumbItem } from '@mattymroz/tessera/breadcrumb'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import Folder from 'lucide-react/icons/folder'
import House from 'lucide-react/icons/house'
import Link from 'next/link'
import { useState } from 'react'

const FOLDERS = ['Home', 'Projects', 'Website', 'Drafts', 'Spring', 'Cover']

export function Preview() {
  return (
    <Breadcrumb aria-label="You are here" moreLabel="Levels in between">
      <BreadcrumbItem href="#home" icon={<House />}>
        Home
      </BreadcrumbItem>
      <BreadcrumbItem href="#projects">Projects</BreadcrumbItem>
      <BreadcrumbItem href="#website">Website</BreadcrumbItem>
      <BreadcrumbItem href="#drafts">Drafts</BreadcrumbItem>
      <BreadcrumbItem href="#spring">Spring campaign</BreadcrumbItem>
      <BreadcrumbItem>Cover page</BreadcrumbItem>
    </Breadcrumb>
  )
}

export function Links() {
  return (
    <Breadcrumb aria-label="Path of links" moreLabel="Levels in between">
      <BreadcrumbItem href="#projects">Projects</BreadcrumbItem>
      <BreadcrumbItem href="#website">Website</BreadcrumbItem>
      <BreadcrumbItem href="#spring">Spring campaign</BreadcrumbItem>
      <BreadcrumbItem>Cover page</BreadcrumbItem>
    </Breadcrumb>
  )
}

export function Buttons() {
  return (
    <Breadcrumb variant="button" aria-label="Path of buttons" moreLabel="Levels in between">
      <BreadcrumbItem href="#projects">Projects</BreadcrumbItem>
      <BreadcrumbItem href="#website">Website</BreadcrumbItem>
      <BreadcrumbItem href="#spring">Spring campaign</BreadcrumbItem>
      <BreadcrumbItem>Cover page</BreadcrumbItem>
    </Breadcrumb>
  )
}

export function Track() {
  return (
    <Breadcrumb variant="track" aria-label="Path in a track" moreLabel="Levels in between">
      <BreadcrumbItem href="#projects">Projects</BreadcrumbItem>
      <BreadcrumbItem href="#website">Website</BreadcrumbItem>
      <BreadcrumbItem href="#spring">Spring campaign</BreadcrumbItem>
      <BreadcrumbItem>Cover page</BreadcrumbItem>
    </Breadcrumb>
  )
}

export function PageHead() {
  return (
    <div className="flex w-full max-w-96 flex-col gap-group">
      <Breadcrumb aria-label="Where this page is" moreLabel="Levels in between">
        <BreadcrumbItem href="/components" link={Link}>
          Components
        </BreadcrumbItem>
        <BreadcrumbItem>Breadcrumb</BreadcrumbItem>
      </Breadcrumb>
      <Heading level={4} variant="screen-title">
        Breadcrumb
      </Heading>
      <Text as="p" variant="description">
        The first name starts exactly where the title does.
      </Text>
    </div>
  )
}

export function Slashes() {
  return (
    <Breadcrumb separator="slash" aria-label="Path with slashes" moreLabel="Levels in between">
      <BreadcrumbItem href="#library">library</BreadcrumbItem>
      <BreadcrumbItem href="#components">components</BreadcrumbItem>
      <BreadcrumbItem>breadcrumb.tsx</BreadcrumbItem>
    </Breadcrumb>
  )
}

export function Folders() {
  const [depth, setDepth] = useState(3)
  const next = FOLDERS[depth]
  return (
    <div className="flex w-full max-w-96 flex-col items-start gap-card">
      <Breadcrumb variant="track" aria-label="Open folder" moreLabel="Folders in between">
        {FOLDERS.slice(0, depth).map((folder, index) =>
          index === depth - 1 ? (
            <BreadcrumbItem key={folder}>{folder}</BreadcrumbItem>
          ) : (
            <BreadcrumbItem key={folder} onClick={() => setDepth(index + 1)}>
              {folder}
            </BreadcrumbItem>
          ),
        )}
      </Breadcrumb>
      <Button variant="soft" icon={<Folder />} aria-disabled={next === undefined} onClick={() => setDepth(depth + 1)}>
        {next === undefined ? 'This folder is empty' : `Open ${next}`}
      </Button>
    </div>
  )
}

export function LongNames() {
  return (
    <Card>
      <div className="w-64">
        <Breadcrumb aria-label="A path that does not fit" moreLabel="Levels in between">
          <BreadcrumbItem href="#library">Library</BreadcrumbItem>
          <BreadcrumbItem href="#series">The road out of the mountains</BreadcrumbItem>
          <BreadcrumbItem>A letter nobody was meant to read</BreadcrumbItem>
        </Breadcrumb>
      </div>
    </Card>
  )
}
