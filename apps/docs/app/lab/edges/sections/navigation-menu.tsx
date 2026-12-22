'use client'

import { Button } from '@mattymroz/tessera/button'
import { NavigationMenu, NavigationMenuGroup, NavigationMenuItem, NavigationMenuLink } from '@mattymroz/tessera/navigation-menu'
import FileText from 'lucide-react/icons/file-text'
import { useId, type ComponentProps } from 'react'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const PAGES = Array.from({ length: 24 }, (_, index) => `Page ${index + 1}`)

function Row({ name, ...props }: { readonly name: string } & Omit<ComponentProps<typeof NavigationMenu>, 'aria-label' | 'menuLabel' | 'closeLabel'>) {
  const id = useId()
  return (
    <div className="flex w-full">
      <NavigationMenu {...props} aria-label={`${name} ${id}`} menuLabel="Menu" closeLabel="Close" />
    </div>
  )
}

export function NavigationMenuEdge() {
  return (
    <Edge data-edge-component="navigation-menu" title="NavigationMenu">
      {SIZES.map((size) => (
        <Row key={size} name={size} size={size} actions={<Button size={size}>Go</Button>}>
          <NavigationMenuItem label={size}>
            <NavigationMenuGroup label={LONG}>
              <NavigationMenuLink href="#long" icon={<FileText />} title={LONG} description={LONG} />
              <NavigationMenuLink href="#long" title="A" />
            </NavigationMenuGroup>
          </NavigationMenuItem>
          <NavigationMenuItem label="A" href="#a" current />
        </Row>
      ))}
      <Row name="Long name">
        <NavigationMenuItem label={LONG} footer="A">
          <NavigationMenuGroup aria-label="One letter">
            <NavigationMenuLink href="#one" title="A" />
          </NavigationMenuGroup>
        </NavigationMenuItem>
        <NavigationMenuItem label={LONG} href="#long" />
      </Row>
      <Row name="Many pages" panel="wide">
        <NavigationMenuItem label="Pages">
          {['First', 'Second'].map((label) => (
            <NavigationMenuGroup key={label} label={label}>
              {PAGES.map((page) => (
                <NavigationMenuLink key={page} href="#pages" title={page} />
              ))}
            </NavigationMenuGroup>
          ))}
        </NavigationMenuItem>
        <NavigationMenuItem label="None" href="#none" />
      </Row>
    </Edge>
  )
}
