'use client'

import { Badge } from '@mattymroz/tessera/badge'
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
import MessagesSquare from 'lucide-react/icons/messages-square'
import TypeIcon from 'lucide-react/icons/type'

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

function Tools() {
  return (
    <NavigationMenuGroup label="Make">
      <NavigationMenuLink href={HERE} icon={<Languages />} title="Translate" description="Pages in, pages out" />
      <NavigationMenuLink href={HERE} icon={<Eraser />} title="Clean" description="Old text off the art" />
      <NavigationMenuLink href={HERE} icon={<TypeIcon />} title="Letter" description="New text in the bubbles" />
    </NavigationMenuGroup>
  )
}

function Lessons() {
  return (
    <>
      <NavigationMenuGroup label="Start">
        <NavigationMenuLink href={HERE} icon={<GraduationCap />} title="First chapter" description="Done in 10 minutes" />
        <NavigationMenuLink href={HERE} icon={<BookOpen />} title="Handbook" description="Every button explained" />
      </NavigationMenuGroup>
      <NavigationMenuGroup label="Ask">
        <NavigationMenuLink href={HERE} icon={<MessagesSquare />} title="Forum" description="Talk to other letterers" />
        <NavigationMenuLink href={HERE} icon={<LifeBuoy />} title="Help" description="We write back today" />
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
      <span className="flex items-center gap-group">
        <Text variant="label">Voices</Text>
        <Badge size="sm">New</Badge>
      </span>
      <Text as="p" variant="description">
        Every character reads their own lines aloud.
      </Text>
    </>
  )
}

export function Preview() {
  return (
    <div className="w-full">
      <Card>
        <header className="flex h-10 items-center gap-card">
          <Brand />
          <NavigationMenu
            aria-label="Harbour"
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
              <Tools />
            </NavigationMenuItem>
            <NavigationMenuItem label="Learn">
              <Lessons />
            </NavigationMenuItem>
            <NavigationMenuItem label="Pricing" href={HERE} />
          </NavigationMenu>
        </header>
        <div className="flex flex-col items-center gap-group py-16 text-center">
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

export function UnderItem() {
  return (
    <div className="flex w-72 max-w-full">
      <NavigationMenu aria-label="Harbour" menuLabel="Menu" closeLabel="Close the menu">
        <NavigationMenuItem label="Product">
          <Tools />
        </NavigationMenuItem>
        <NavigationMenuItem label="Learn">
          <Lessons />
        </NavigationMenuItem>
        <NavigationMenuItem label="Pricing" href={HERE} />
      </NavigationMenu>
    </div>
  )
}

export function Wide() {
  return (
    <NavigationMenu aria-label="Harbour" menuLabel="Menu" closeLabel="Close the menu" panel="wide">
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
          <NavigationMenuLink href={HERE} title="Handbook" />
        </NavigationMenuGroup>
        <NavigationMenuGroup label="Ask">
          <NavigationMenuLink href={HERE} title="Forum" />
          <NavigationMenuLink href={HERE} title="Help" />
        </NavigationMenuGroup>
      </NavigationMenuItem>
      <NavigationMenuItem label="Pricing" href={HERE} />
    </NavigationMenu>
  )
}

export function Current() {
  return (
    <div className="flex w-72 max-w-full">
      <NavigationMenu aria-label="Harbour" menuLabel="Menu" closeLabel="Close the menu">
        <NavigationMenuItem label="Product">
          <Tools />
        </NavigationMenuItem>
        <NavigationMenuItem label="Learn" current>
          <NavigationMenuGroup aria-label="Learn">
            <NavigationMenuLink href={HERE} title="First chapter" />
            <NavigationMenuLink href={HERE} title="Handbook" current />
            <NavigationMenuLink href={HERE} title="Forum" badge={<Badge>3 new</Badge>} />
          </NavigationMenuGroup>
        </NavigationMenuItem>
        <NavigationMenuItem label="Pricing" href={HERE} />
      </NavigationMenu>
    </div>
  )
}

export function Phone() {
  return (
    <div className="w-72 max-w-full">
      <Card>
        <div className="flex h-10 items-center gap-card">
          <Brand />
          <NavigationMenu aria-label="Harbour" menuLabel="Menu" closeLabel="Close the menu" actions={<Button variant="solid">Start free</Button>}>
            <NavigationMenuItem label="Product" footer={<Link href={HERE}>All features</Link>}>
              <Tools />
            </NavigationMenuItem>
            <NavigationMenuItem label="Learn">
              <Lessons />
            </NavigationMenuItem>
            <NavigationMenuItem label="Pricing" href={HERE} />
          </NavigationMenu>
        </div>
      </Card>
    </div>
  )
}
