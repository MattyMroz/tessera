'use client'

import './dark.css'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Input } from '@mattymroz/tessera/input'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { PercentSlider } from '../../../../site/percent-slider'
import { FavouriteButton } from '../../../../site/review'

const CHOICES = [
  { id: 'A', title: 'As it is now', ladder: 'now', pill: 'gray', good: 'Cards and windows stand out clearly from the black page.', bad: 'The bigger the window, the more it looks gray.' },
  { id: 'B', title: 'Deeper black', ladder: 'deep', pill: 'gray', good: 'Dark stays dark: cards #1a1a1a, windows #222222.', bad: 'The steps between page, card and window are smaller.' },
  { id: 'C', title: 'Deeper black, white choice', ladder: 'deep', pill: 'white', good: 'The chosen option is seen at once, as in the old Tessera.', bad: 'Many groups on one screen shout over the main button.' },
  { id: 'D', title: 'As now, white choice', ladder: 'now', pill: 'white', good: 'The strongest contrast of a choice.', bad: 'White and gray together make the screen restless.' },
] as const

const PICK = 'B'
const RANGES = ['Day', 'Week', 'Month'] as const

function Sample({ id }: { readonly id: string }) {
  return (
    <>
      <Card>
        <CardHeader level={4} title="Reading" />
        <div className="dk-stack">
          <ToggleGroup aria-label={`Range ${id}`} defaultValue="Week">
            {RANGES.map((range) => (
              <ToggleGroupItem key={range} value={range}>
                {range}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <PercentSlider label="Brightness" value={60} />
          <Nav aria-label={`Places ${id}`}>
            <NavItem href="#library" current trail={38}>
              Library
            </NavItem>
            <NavItem href="#notes" trail={4}>
              Notes
            </NavItem>
          </Nav>
          <Switch defaultChecked>Turn pages by itself</Switch>
        </div>
      </Card>
      <div data-recipe="surface" data-level="modal" data-surface="" data-inset="dialog" className="dk-stack">
        <Heading level={4}>New project</Heading>
        <Text variant="description">A window over the page.</Text>
        <Input aria-label={`Name ${id}`} placeholder="Name" />
        <div className="dk-head">
          <Button>Cancel</Button>
          <Button variant="solid">Create</Button>
        </div>
      </div>
    </>
  )
}

export function DarkChoices() {
  const { choices, setChoice } = useTheme(mangashift)
  return (
    <>
      <div>
        <Button variant="soft" onClick={() => setChoice('mode', choices.mode === 'dark' ? 'light' : 'dark')}>
          {choices.mode === 'dark' ? 'Back to the light mode' : 'Turn the dark mode on'}
        </Button>
      </div>
      <div className="dk-grid">
        {CHOICES.map(({ id, title, ladder, pill, good, bad }) => (
          <section key={id} aria-label={title} className="dk-choice">
            <div className="dk-head">
              <Heading level={3}>{`${id}. ${title}`}</Heading>
              {id === PICK && <Badge size="sm">Recommended</Badge>}
              <div className="ml-auto">
                <FavouriteButton name="dark" variant={id} />
              </div>
            </div>
            <div className="dk-sample" data-ladder={ladder} data-pill={pill}>
              <Sample id={id} />
            </div>
            <Text as="p">{`+ ${good}`}</Text>
            <Text as="p" variant="description">{`− ${bad}`}</Text>
          </section>
        ))}
      </div>
    </>
  )
}
