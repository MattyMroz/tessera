import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Input } from '@mattymroz/tessera/input'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import BookOpen from 'lucide-react/icons/book-open'
import Folder from 'lucide-react/icons/folder'
import Globe from 'lucide-react/icons/globe'
import Search from 'lucide-react/icons/search'
import Sparkles from 'lucide-react/icons/sparkles'
import { useState } from 'react'

const PLACES = [
  { id: 'library', title: 'Library', icon: <BookOpen />, trail: '38' },
  { id: 'notebooks', title: 'Notebooks', icon: <Folder />, trail: '4' },
  { id: 'monitor', title: 'Web monitor', icon: <Globe />, trail: '3' },
  { id: 'ask', title: 'Ask', icon: <Sparkles />, trail: undefined },
] as const

export function Library() {
  const [place, setPlace] = useState<string>('library')
  return (
    <Card>
      <div className="flex flex-col gap-group">
        <Input aria-label="Search the library" placeholder="Search" start={<Search />} end={<Kbd size="sm">/</Kbd>} />
        <Nav aria-label="Library">
          <NavGroup label="Research">
            {PLACES.map(({ id, title, icon, trail }) => (
              <NavItem
                key={id}
                href={`#${id}`}
                icon={icon}
                trail={trail}
                current={place === id}
                onClick={(event) => {
                  event.preventDefault()
                  setPlace(id)
                }}
              >
                {title}
              </NavItem>
            ))}
          </NavGroup>
        </Nav>
        <Button variant="solid" icon={<Sparkles />}>
          New research
        </Button>
      </div>
    </Card>
  )
}
