'use client'

import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import FileText from 'lucide-react/icons/file-text'
import { useId } from 'react'
import { Edge, LONG } from '../edge'

const LETTERS = ['A', 'B', 'C'] as const
const CHAPTERS = Array.from({ length: 12 }, (_, index) => `Chapter ${index + 1}`)

function Columns() {
  const id = useId()
  return (
    <>
      <Nav size="xs" aria-label={`One character ${id}`}>
        {LETTERS.map((letter) => (
          <NavItem key={letter} href="#letters" current={letter === 'A'} trail={1}>
            {letter}
          </NavItem>
        ))}
      </Nav>
      <Nav size="xl" aria-label={`Long names ${id}`}>
        <NavGroup label={LONG} count={128}>
          <NavItem href="#long" current icon={<FileText />} trail={128}>
            {LONG}
          </NavItem>
          <NavItem href="#long">{LONG}</NavItem>
        </NavGroup>
      </Nav>
      <Nav aria-label={`Many pages, none of them current ${id}`}>
        <NavGroup>
          <NavItem href="#cover">Cover</NavItem>
        </NavGroup>
        <NavGroup label="Chapters" count={CHAPTERS.length}>
          {CHAPTERS.map((chapter) => (
            <NavItem key={chapter} href="#chapters">
              {chapter}
            </NavItem>
          ))}
        </NavGroup>
      </Nav>
      <Nav orientation="horizontal" aria-label={`A row ${id}`}>
        {LETTERS.map((letter) => (
          <NavItem key={letter} href="#row" current={letter === 'B'}>
            {letter}
          </NavItem>
        ))}
        <NavItem href="#row">{LONG}</NavItem>
        <NavItem href="#row" trail={12}>
          Cover
        </NavItem>
      </Nav>
      <div data-recipe="surface" data-level="sunken" data-surface="" data-inset="group" className="max-w-full">
        <Nav variant="raised" aria-label={`Raised ${id}`}>
          <NavItem href="#raised" current>
            {LONG}
          </NavItem>
          <NavItem href="#raised">A</NavItem>
        </Nav>
      </div>
    </>
  )
}

export function NavEdge() {
  return (
    <Edge data-edge-component="nav" title="Nav">
      <Columns />
    </Edge>
  )
}
