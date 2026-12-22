'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Link } from '@mattymroz/tessera/link'
import { NavigationMenu, NavigationMenuGroup, NavigationMenuItem, NavigationMenuLink } from '@mattymroz/tessera/navigation-menu'
import { Text } from '@mattymroz/tessera/text'
import BookOpen from 'lucide-react/icons/book-open'
import Eraser from 'lucide-react/icons/eraser'
import GraduationCap from 'lucide-react/icons/graduation-cap'
import Languages from 'lucide-react/icons/languages'
import LifeBuoy from 'lucide-react/icons/life-buoy'
import Printer from 'lucide-react/icons/printer'
import TypeIcon from 'lucide-react/icons/type'
import Users from 'lucide-react/icons/users'

const HERE = '#harbour'

function Brand() {
  return (
    <span className="flex items-center gap-group">
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-10 10h20A10 10 0 0 0 12 2Z" />
        <path fill="currentColor" opacity="0.4" d="M2 14h20a10 10 0 0 1-20 0Z" />
      </svg>
      <Text variant="label">Harbour</Text>
    </span>
  )
}

function Product() {
  return (
    <>
      <NavigationMenuGroup label="Make">
        <NavigationMenuLink href={HERE} icon={<Languages />} title="Translate" description="Pages in, pages out" />
        <NavigationMenuLink href={HERE} icon={<Eraser />} title="Clean" description="Old text off the art" />
        <NavigationMenuLink href={HERE} icon={<TypeIcon />} title="Letter" description="New text in the bubbles" />
      </NavigationMenuGroup>
      <NavigationMenuGroup label="Share">
        <NavigationMenuLink href={HERE} icon={<BookOpen />} title="Publish" description="A reader with your address" />
        <NavigationMenuLink href={HERE} icon={<Printer />} title="Print" description="Files a printer accepts" />
        <NavigationMenuLink href={HERE} icon={<Users />} title="Team" description="Comments and versions" />
      </NavigationMenuGroup>
    </>
  )
}

function News() {
  return (
    <>
      <svg viewBox="0 0 160 100" className="w-full flex-1" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" d="M14 50v0M30 38v24M46 22v56M62 34v32M78 12v76M94 28v44M110 40v20M126 24v52M142 44v12" />
      </svg>
      <Text variant="label">New: Voices</Text>
      <Text as="p" variant="description">
        Every character reads their own lines aloud.
      </Text>
    </>
  )
}

function Learn() {
  return (
    <NavigationMenuGroup aria-label="Learn">
      <NavigationMenuLink href={HERE} icon={<GraduationCap />} title="First chapter" description="From a scan to a page in 10 minutes" />
      <NavigationMenuLink href={HERE} icon={<LifeBuoy />} title="Help" description="Answers, and people who write back" />
    </NavigationMenuGroup>
  )
}

export function Preview() {
  return (
    <div className="w-full">
      <Card>
        <header className="flex h-10 items-center gap-card">
          <Brand />
          <NavigationMenu
            aria-label="Main"
            menuLabel="Menu"
            closeLabel="Close the menu"
            actions={
              <>
                <Button variant="ghost">Sign in</Button>
                <Button variant="solid">Start free</Button>
              </>
            }
          >
            <NavigationMenuItem label="Product" aside={<News />} footer={<Link href={HERE}>All features</Link>}>
              <Product />
            </NavigationMenuItem>
            <NavigationMenuItem label="Learn">
              <Learn />
            </NavigationMenuItem>
            <NavigationMenuItem label="Pricing" href={HERE} />
          </NavigationMenu>
        </header>
        <div className="flex flex-col items-center gap-group px-4 py-16 text-center">
          <Heading level={2} variant="display">
            The whole volume by tomorrow
          </Heading>
          <Text as="p" variant="lead">
            Translate, clean and letter manga on one screen.
          </Text>
        </div>
      </Card>
    </div>
  )
}

export function ByItem() {
  return (
    <NavigationMenu aria-label="Main" menuLabel="Menu" closeLabel="Close the menu">
      <NavigationMenuItem label="Product">
        <Product />
      </NavigationMenuItem>
      <NavigationMenuItem label="Learn">
        <Learn />
      </NavigationMenuItem>
      <NavigationMenuItem label="Pricing" href={HERE} />
    </NavigationMenu>
  )
}

export function Wide() {
  return (
    <NavigationMenu aria-label="Main" menuLabel="Menu" closeLabel="Close the menu" panel="wide">
      <NavigationMenuItem label="Product">
        <NavigationMenuGroup label="Make">
          <NavigationMenuLink href={HERE} title="Translate" />
          <NavigationMenuLink href={HERE} title="Clean" />
          <NavigationMenuLink href={HERE} title="Letter" />
        </NavigationMenuGroup>
        <NavigationMenuGroup label="Share">
          <NavigationMenuLink href={HERE} title="Publish" />
          <NavigationMenuLink href={HERE} title="Print" />
          <NavigationMenuLink href={HERE} title="Team" />
        </NavigationMenuGroup>
      </NavigationMenuItem>
      <NavigationMenuItem label="Learn">
        <NavigationMenuGroup label="Start">
          <NavigationMenuLink href={HERE} title="First chapter" />
          <NavigationMenuLink href={HERE} title="Examples" />
        </NavigationMenuGroup>
        <NavigationMenuGroup label="Ask">
          <NavigationMenuLink href={HERE} title="Help" />
          <NavigationMenuLink href={HERE} title="Forum" />
        </NavigationMenuGroup>
      </NavigationMenuItem>
      <NavigationMenuItem label="Pricing" href={HERE} />
    </NavigationMenu>
  )
}
