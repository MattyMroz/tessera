'use client'

import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import Search from 'lucide-react/icons/search'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const CURRENT = "[aria-current='page']"
const PORT = "[data-slot='viewport']"

function reveal(column: HTMLElement | null): void {
  const item = column?.querySelector<HTMLElement>(CURRENT)
  const port = item?.closest<HTMLElement>(PORT)
  if (!item || !port) return
  const row = item.getBoundingClientRect()
  const view = port.getBoundingClientRect()
  if (row.top >= view.top && row.bottom <= view.bottom) return
  port.scrollTop += row.top + row.height / 2 - view.top - view.height / 2
}

export type SidebarGroup = { readonly label: string; readonly items: readonly { readonly href: string; readonly title: string }[] }

export function Sidebar({ groups }: { readonly groups: readonly SidebarGroup[] }) {
  const path = usePathname()
  const column = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const wanted = query.trim().toLowerCase()
  const shown = groups
    .map(({ label, items }) => ({ label, items: items.filter(({ title }) => title.toLowerCase().includes(wanted)) }))
    .filter(({ items }) => items.length > 0)

  useEffect(() => reveal(column.current), [path])

  useEffect(() => {
    const find = (event: KeyboardEvent) => {
      if (event.key !== 'k' || !(event.ctrlKey || event.metaKey)) return
      event.preventDefault()
      field.current?.focus()
      field.current?.select()
    }
    window.addEventListener('keydown', find)
    return () => window.removeEventListener('keydown', find)
  }, [])

  return (
    <div ref={column} className="-mx-3 flex min-h-0 min-w-0 flex-1 flex-col gap-group">
      <div className="px-3 pt-1">
        <Input ref={field} aria-label="Find a page" placeholder="Find a page" value={query} onChange={(event) => setQuery(event.currentTarget.value)} start={<Search />} end={<Kbd size="sm" keys={['Ctrl', 'K']} />} />
      </div>
      <ScrollArea aria-label="Pages">
        <div className="px-3 pb-1">
          <Nav aria-label="Pages">
            {shown.map(({ label, items }) => (
              <NavGroup key={label} label={label} count={items.length}>
                {items.map(({ href, title }) => (
                  <NavItem key={href} href={href} link={Link} current={path === href}>
                    {title}
                  </NavItem>
                ))}
              </NavGroup>
            ))}
          </Nav>
        </div>
      </ScrollArea>
    </div>
  )
}
