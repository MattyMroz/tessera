import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Link } from '@mattymroz/tessera/link'
import { Menu, MenuItem } from '@mattymroz/tessera/menu'
import { Tessera } from '@mattymroz/tessera/tessera'
import { Text } from '@mattymroz/tessera/text'
import Bell from 'lucide-react/icons/bell'
import { createContext, use, useState, type ComponentPropsWithRef, type MouseEvent } from 'react'

const GoContext = createContext<(address: string) => void>(() => undefined)

function AppLink({ href, onClick, ...rest }: ComponentPropsWithRef<'a'> & { readonly href: string }) {
  const go = use(GoContext)
  const move = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event)
    if (event.defaultPrevented) return
    event.preventDefault()
    go(href)
  }
  return <a {...rest} href={href} onClick={move} />
}

export function Routed() {
  const [place, go] = useState('/start')
  return (
    <GoContext value={go}>
      <Tessera link={AppLink}>
        <Group>
          <Button href="/button">Button</Button>
          <Button href="/busy" busy>
            Busy
          </Button>
          <Link href="/link">Link</Link>
          <Menu trigger={<Button variant="soft">Menu</Button>}>
            <MenuItem href="/row">Row</MenuItem>
            <MenuItem href="/next">Next row</MenuItem>
          </Menu>
          <Text>{`At ${place}`}</Text>
        </Group>
      </Tessera>
    </GoContext>
  )
}

export function Islands() {
  const [roots, setRoots] = useState(['First', 'Second'])
  return (
    <Group>
      {roots.map((name) => (
        <Tessera key={name}>
          <Button icon={<Bell />} label={name} />
        </Tessera>
      ))}
      <Button onClick={() => setRoots(roots.slice(1))}>Take the first away</Button>
    </Group>
  )
}

export function Repainted() {
  const [isOwn, paint] = useState(false)
  const look = isOwn ? ({ accent: 'blue', size: 'lg', dir: 'rtl' } as const) : {}
  return (
    <Group axis="column">
      <Button onClick={() => paint(!isOwn)}>Repaint</Button>
      <Card {...look} mode={isOwn ? 'dark' : undefined}>
        <Input label="In a card" />
      </Card>
      <Group {...look}>
        <Input label="In a group" />
      </Group>
    </Group>
  )
}
