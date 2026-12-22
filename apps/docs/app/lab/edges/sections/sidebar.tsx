'use client'

import { Button } from '@mattymroz/tessera/button'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import { Sidebar, SidebarBody, SidebarFold, SidebarFooter, SidebarHeader, SidebarWide, type SidebarVariant } from '@mattymroz/tessera/sidebar'
import { Text } from '@mattymroz/tessera/text'
import FileText from 'lucide-react/icons/file-text'
import Plus from 'lucide-react/icons/plus'
import { useId } from 'react'
import { Edge, LONG } from '../edge'

const PAGES = Array.from({ length: 12 }, (_, index) => `Page ${index + 1}`)

type ColumnProps = { readonly name: string; readonly variant: SidebarVariant; readonly size?: 'xs' | 'xl'; readonly folded?: boolean }

function Column({ name, variant, size, folded }: ColumnProps) {
  return (
    <Sidebar aria-label={name} variant={variant} defaultFolded={folded ?? false} {...(size ? { size } : {})}>
      <SidebarHeader>
        <Button variant="solid" icon={<Plus />}>
          {LONG}
        </Button>
      </SidebarHeader>
      <SidebarBody>
        <Nav aria-label={`Rows of ${name}`} variant={variant === 'sunken' ? 'raised' : 'active'}>
          <NavGroup label={LONG} count={128}>
            <NavItem href="#long" current icon={<FileText />} trail={128}>
              {LONG}
            </NavItem>
            {PAGES.map((page) => (
              <NavItem key={page} href="#page" icon={<FileText />}>
                {page}
              </NavItem>
            ))}
          </NavGroup>
        </Nav>
      </SidebarBody>
      <SidebarFooter>
        <SidebarWide>
          <Text variant="description">{LONG}</Text>
        </SidebarWide>
        <SidebarFold foldLabel="Fold" unfoldLabel="Unfold" />
      </SidebarFooter>
    </Sidebar>
  )
}

function Columns() {
  const id = useId()
  return (
    <>
      <div className="h-80 max-w-full">
        <Column name={`Island ${id}`} variant="island" />
      </div>
      <div className="h-80 max-w-full">
        <Column name={`Folded ${id}`} variant="island" folded />
      </div>
      <div className="h-80 max-w-full">
        <Column name={`Small ${id}`} variant="flush" size="xs" />
      </div>
      <div className="h-80 max-w-full">
        <Column name={`Large and folded ${id}`} variant="sunken" size="xl" folded />
      </div>
    </>
  )
}

export function SidebarEdge() {
  return (
    <Edge data-edge-component="sidebar" title="Sidebar">
      <Columns />
    </Edge>
  )
}
