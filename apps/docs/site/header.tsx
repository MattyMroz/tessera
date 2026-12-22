'use client'

import { Button } from '@mattymroz/tessera/button'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import Monitor from 'lucide-react/icons/monitor'
import Moon from 'lucide-react/icons/moon'
import Sun from 'lucide-react/icons/sun'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Appearance } from './appearance'
import { JOINT_T, Mark } from './logos'
import { MobileMenu } from './mobile-menu'
import type { SidebarGroup } from './sidebar'

const MODES = [
  { value: 'light', label: 'Light', icon: <Sun /> },
  { value: 'system', label: 'System', icon: <Monitor /> },
  { value: 'dark', label: 'Dark', icon: <Moon /> },
] as const

const LINKS = [
  { href: '/docs', label: 'Docs' },
  { href: '/components', label: 'Components' },
  { href: '/review', label: 'Review' },
] as const

export function Header({ groups }: { readonly groups: readonly SidebarGroup[] }) {
  const path = usePathname()
  const { choices, setChoice } = useTheme(mangashift)

  return (
    <header data-recipe="surface" data-variant="header" data-size="lg" data-density="compact">
      <div className="mx-auto flex h-16 max-w-380 items-center gap-group px-6">
        <div className="md:hidden">
          <MobileMenu groups={[{ label: 'Tessera', items: LINKS.map(({ href, label }) => ({ href, title: label })) }, ...groups]} />
        </div>
        <Link href="/" className="flex items-center gap-group">
          <span className="block size-6">
            <Mark shape={JOINT_T} />
          </span>
          <span data-recipe="text" data-variant="title">
            Tessera
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center pl-6 sm:flex">
          {LINKS.map(({ href, label }) => (
            <Button key={href} href={href} link={Link} hug variant={path.startsWith(href) ? 'soft' : 'ghost'} aria-current={path.startsWith(href) ? 'page' : undefined}>
              {label}
            </Button>
          ))}
        </nav>
        <div className="ml-auto sm:hidden">
          <Appearance compact />
        </div>
        <div className="ml-auto hidden items-center gap-group sm:flex">
          <Appearance />
          <ToggleGroup
            aria-label="Color mode"
            value={choices.mode}
            onValueChange={(value) => {
              const mode = MODES.find((option) => option.value === value)
              if (mode) setChoice('mode', mode.value)
            }}
          >
            {MODES.map(({ value, label, icon }) => (
              <ToggleGroupItem key={value} value={value} aria-label={label} icon={icon} />
            ))}
          </ToggleGroup>
        </div>
      </div>
    </header>
  )
}
