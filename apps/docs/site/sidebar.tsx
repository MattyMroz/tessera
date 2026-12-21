'use client'

import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import Search from 'lucide-react/icons/search'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

export type SidebarGroup = { readonly label: string; readonly items: readonly { readonly href: string; readonly title: string }[] }

export function Sidebar({ groups }: { readonly groups: readonly SidebarGroup[] }) {
  const path = usePathname()
  const field = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const wanted = query.trim().toLowerCase()
  const shown = groups
    .map(({ label, items }) => ({ label, items: items.filter(({ title }) => title.toLowerCase().includes(wanted)) }))
    .filter(({ items }) => items.length > 0)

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
    <div className="flex flex-col gap-card">
      <Input ref={field} aria-label="Find a page" placeholder="Find a page" value={query} onChange={(event) => setQuery(event.currentTarget.value)} start={<Search />} end={<Kbd size="sm" keys={['Ctrl', 'K']} />} />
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
  )
}
