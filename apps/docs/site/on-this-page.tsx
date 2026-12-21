'use client'

import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import { useEffect, useState } from 'react'

export type Section = { readonly id: string; readonly title: string }

const READING_ZONE = '-96px 0px -60% 0px'

export function OnThisPage({ sections }: { readonly sections: readonly Section[] }) {
  const [current, setCurrent] = useState(sections[0]?.id)

  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id)
          else visible.delete(target.id)
        }
        const first = sections.find(({ id }) => visible.has(id))
        if (first) setCurrent(first.id)
      },
      { rootMargin: READING_ZONE },
    )
    for (const { id } of sections) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [sections])

  return (
    <Nav aria-label="On this page">
      <NavGroup label="On this page">
        {sections.map(({ id, title }) => (
          <NavItem key={id} href={`#${id}`} current={current === id}>
            {title}
          </NavItem>
        ))}
      </NavGroup>
    </Nav>
  )
}
