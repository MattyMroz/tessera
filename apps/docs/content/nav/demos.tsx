'use client'

import { Card } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import { Text } from '@mattymroz/tessera/text'
import Archive from 'lucide-react/icons/archive'
import FilePen from 'lucide-react/icons/file-pen'
import Folder from 'lucide-react/icons/folder'
import Settings2 from 'lucide-react/icons/settings-2'
import Users from 'lucide-react/icons/users'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const WORK = [
  { href: '#projects', title: 'Projects', icon: <Folder />, count: 12 },
  { href: '#drafts', title: 'Drafts', icon: <FilePen />, count: 3 },
  { href: '#archive', title: 'Archive', icon: <Archive />, count: 128 },
]
const TEAM = [
  { href: '#members', title: 'Members', icon: <Users />, count: 8 },
  { href: '#settings', title: 'Settings', icon: <Settings2 />, count: undefined },
]
const PAGES = ['Projects', 'Drafts', 'Archive', 'Members']
const SITE = ['Guide', 'Examples', 'Prices', 'News']
const SETTINGS = [
  { title: 'Appearance', text: 'Light or dark, the accent and the size of text.' },
  { title: 'Shortcuts', text: 'The keys of every command. Click one to change it.' },
  { title: 'Storage', text: 'Where projects are kept and how much room they take.' },
]
const COMPONENTS = [
  { href: '/components/nav', title: 'Nav' },
  { href: '/components/tabs', title: 'Tabs' },
  { href: '/components/breadcrumb', title: 'Breadcrumb' },
]
const CHAPTERS = [
  { href: '#1', title: 'The road out of the mountains', pages: 24 },
  { href: '#2', title: 'A letter nobody was meant to read', pages: 31 },
  { href: '#3', title: 'Winter', pages: 18 },
]

export function Preview() {
  const [page, setPage] = useState('#projects')
  return (
    <div className="w-56 max-w-full">
      <Nav aria-label="Workspace">
        <NavGroup label="Work" count={WORK.length}>
          {WORK.map(({ href, title, icon, count }) => (
            <NavItem key={href} href={href} icon={icon} trail={count} current={page === href} onClick={() => setPage(href)}>
              {title}
            </NavItem>
          ))}
        </NavGroup>
        <NavGroup label="Team" count={TEAM.length}>
          {TEAM.map(({ href, title, icon, count }) => (
            <NavItem key={href} href={href} icon={icon} trail={count} current={page === href} onClick={() => setPage(href)}>
              {title}
            </NavItem>
          ))}
        </NavGroup>
      </Nav>
    </div>
  )
}

export function List() {
  const [page, setPage] = useState('Projects')
  return (
    <div className="w-48 max-w-full">
      <Nav aria-label="Pages as text">
        {PAGES.map((title) => (
          <NavItem key={title} href={`#${title}`} current={page === title} onClick={() => setPage(title)}>
            {title}
          </NavItem>
        ))}
      </Nav>
    </div>
  )
}

export function Icons() {
  const [page, setPage] = useState('#projects')
  return (
    <div className="w-48 max-w-full">
      <Nav aria-label="Pages with icons">
        {WORK.map(({ href, title, icon, count }) => (
          <NavItem key={href} href={href} icon={icon} trail={count} current={page === href} onClick={() => setPage(href)}>
            {title}
          </NavItem>
        ))}
      </Nav>
    </div>
  )
}

export function Raised() {
  const [page, setPage] = useState('Projects')
  return (
    <div data-recipe="surface" data-level="sunken" data-surface="" data-inset="group" className="w-52 max-w-full">
      <Nav aria-label="Pages on a gray column" variant="raised">
        {PAGES.map((title) => (
          <NavItem key={title} href={`#${title}`} current={page === title} onClick={() => setPage(title)}>
            {title}
          </NavItem>
        ))}
      </Nav>
    </div>
  )
}

export function SiteHeader() {
  const [page, setPage] = useState('Guide')
  return (
    <Nav aria-label="Site" orientation="horizontal">
      {SITE.map((title) => (
        <NavItem key={title} href={`#${title}`} current={page === title} onClick={() => setPage(title)}>
          {title}
        </NavItem>
      ))}
    </Nav>
  )
}

export function SettingsScreen() {
  const [chosen, setChosen] = useState('Appearance')
  return (
    <Card>
      <div className="flex flex-wrap gap-card">
        <div className="w-40">
          <Nav aria-label="Settings">
            {SETTINGS.map(({ title }) => (
              <NavItem key={title} href={`#${title}`} current={chosen === title} onClick={() => setChosen(title)}>
                {title}
              </NavItem>
            ))}
          </Nav>
        </div>
        <div className="flex w-48 flex-col gap-group pt-2">
          <Heading level={4}>{chosen}</Heading>
          <Text as="p">{SETTINGS.find(({ title }) => title === chosen)?.text}</Text>
        </div>
      </div>
    </Card>
  )
}

export function Router() {
  const path = usePathname()
  return (
    <div className="w-48 max-w-full">
      <Nav aria-label="Components">
        {COMPONENTS.map(({ href, title }) => (
          <NavItem key={href} href={href} link={Link} current={path === href}>
            {title}
          </NavItem>
        ))}
      </Nav>
    </div>
  )
}

export function LongNames() {
  const [chapter, setChapter] = useState('#1')
  return (
    <div className="w-48 max-w-full">
      <Nav aria-label="Chapters" size="md">
        {CHAPTERS.map(({ href, title, pages }) => (
          <NavItem key={href} href={href} trail={pages} current={chapter === href} onClick={() => setChapter(href)}>
            {title}
          </NavItem>
        ))}
      </Nav>
    </div>
  )
}
