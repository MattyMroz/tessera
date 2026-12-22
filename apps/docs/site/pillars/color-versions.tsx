'use client'

import { Text } from '@mattymroz/tessera/text'
import { COLOR_PAIRS, LEAST } from '@mattymroz/tessera/theme/color-spec'
import { useRef, type ReactNode } from 'react'
import { ACCENT_USES, DARK, LIGHT, NOW, PILLS, type Draft } from './color-drafts'
import { differencesIn, shownPoints, shownRatio, useAccentShare, useColorReading, type Differences } from './color-measure'
import { ChoiceScene, LibraryScene, WorkScene } from './color-scenes'
import { ColorScope, type Mode } from './color-scope'
import { ShareOfAccent, useSampleAccent } from './color-share'
import { TryOnSite } from './color-try'
import { Scope } from './paint'
import { Versions, type Version } from './versions'

// ── Figures ───────────────────────────────────────────────────────────────────

type Figure = { readonly pair: string; readonly title: string }

const TEXT: Figure = { pair: 'Text', title: 'Text' }
const DESCRIPTION: Figure = { pair: 'Description', title: 'Description' }
const CHECKBOX: Figure = { pair: 'Edge of an empty checkbox', title: 'Checkbox edge' }
const HOVER: Figure = { pair: 'Hover of a soft button', title: 'Hover step' }
const PRESS: Figure = { pair: 'Press of a button', title: 'Press step' }
const TRACK: Figure = { pair: 'Track', title: 'Track step' }
const PILL: Figure = { pair: 'Chosen pill beside its card', title: 'Pill step' }

const FIGURES: Readonly<Record<Mode, readonly Figure[]>> = {
  light: [TEXT, DESCRIPTION, CHECKBOX, HOVER, PRESS, TRACK],
  dark: [TEXT, CHECKBOX, HOVER, PRESS, TRACK, PILL],
}

const ASKED = [...FIGURES.light, ...FIGURES.dark].map(({ pair }) => pair)
const MEASURED = COLOR_PAIRS.filter(({ name }) => ASKED.includes(name))

function readFigures(host: HTMLElement): Differences {
  return differencesIn(host, MEASURED)
}

function Figures({ figures, differences }: { readonly figures: readonly Figure[]; readonly differences: Differences | undefined }) {
  return (
    <dl className="grid grid-cols-3 gap-x-4 gap-y-3">
      {figures.map(({ pair, title }) => {
        const kind = MEASURED.find(({ name }) => name === pair)?.kind ?? 'text'
        const show = kind === 'step' || kind === 'plane' ? shownPoints : shownRatio
        const value = differences?.get(pair)?.value
        return (
          <div key={pair} className="flex min-w-0 flex-col">
            <dt>
              <Text variant="description">{title}</Text>
            </dt>
            <dd>{value === undefined ? '…' : show(value)}</dd>
            <dd>
              <Text variant="description">{value !== undefined && value < LEAST[kind] ? `under ${show(LEAST[kind])}` : 'enough'}</Text>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

// ── Samples ───────────────────────────────────────────────────────────────────

function Screen({ children }: { readonly children: ReactNode }) {
  return (
    <Scope className="overflow-clip" paint={{ borderRadius: '--ts-space-card', boxShadow: '--ts-depth-base-shadow' }}>
      {children}
    </Scope>
  )
}

type SampleProps = { readonly mode: Mode; readonly draft: Draft; readonly name: string; readonly figures: readonly Figure[]; readonly scene: typeof WorkScene }

function Sample({ mode, draft, name, figures, scene: Scene }: SampleProps) {
  const host = useRef<HTMLDivElement>(null)
  const differences = useColorReading(host, readFigures, 'calm')
  return (
    <div className="flex w-full flex-col items-stretch gap-4 self-start">
      <Screen>
        <ColorScope ref={host} mode={mode} values={draft.values} data-recipe="surface" data-variant="page">
          <Scene name={name} />
        </ColorScope>
      </Screen>
      <Figures figures={figures} differences={differences} />
      <div>
        <TryOnSite name={name} mode={mode} {...draft} />
      </div>
    </div>
  )
}

function UseSample({ draft, name }: { readonly draft: Draft; readonly name: string }) {
  const accent = useSampleAccent()
  const host = useRef<HTMLDivElement>(null)
  const share = useAccentShare(host)
  return (
    <div className="flex w-full flex-col items-stretch gap-4 self-start">
      <Screen>
        <ColorScope ref={host} accent={accent} values={draft.values} data-recipe="surface" data-variant="page">
          <Scope values={draft.inner}>
            <LibraryScene name={name} />
          </Scope>
        </ColorScope>
      </Screen>
      <ShareOfAccent share={share} />
      <div>
        <TryOnSite name={name} accent="violet" {...draft} />
      </div>
    </div>
  )
}

// ── Versions ──────────────────────────────────────────────────────────────────

type Facts = Omit<Version, 'sample'>

function ladder(mode: Mode, draft: Draft, facts: Facts): Version {
  return { ...facts, sample: <Sample mode={mode} draft={draft} name={`${mode} ${facts.id}`} figures={FIGURES[mode]} scene={WorkScene} /> }
}

function pill(draft: Draft, facts: Facts): Version {
  return { ...facts, sample: <Sample mode="dark" draft={draft} name={`pill ${facts.id}`} figures={[PILL]} scene={ChoiceScene} /> }
}

function accented(draft: Draft, facts: Facts): Version {
  return { ...facts, sample: <UseSample draft={draft} name={`accent ${facts.id}`} /> }
}

const WHITES: readonly Version[] = [
  ladder('light', LIGHT.former, { id: 'A', title: 'As it was', good: 'The whitest page.', bad: 'Page and card were almost the same white, and only a shadow told them apart. On a large screen the page glared a little.' }),
  ladder('light', NOW, { id: 'B', title: 'Milk', pick: true, good: 'The library uses it now. The page is one step softer and the cards stay white, so they come forward by themselves. No cream in it.', bad: 'Next to a pure white window of another program the page looks a touch darker.' }),
  ladder('light', LIGHT.firm, { id: 'C', title: 'Milk with firmer controls', good: 'Buttons, fields and tracks are easier to spot.', bad: 'More gray on a screen full of controls.' }),
  ladder('light', LIGHT.islands, { id: 'D', title: 'One island color', good: 'Panels, cards and windows share one tone. Only the work area and the things you click differ, like in a code editor.', bad: 'Cards lie flat, and a large panel starts to look gray.' }),
]

const BLACKS: readonly Version[] = [
  ladder('dark', DARK.former, { id: 'A', title: 'As it was', good: 'The deepest black.', bad: 'The page was nearly black, so cards and windows glowed on it. A track disappeared on an island.' }),
  ladder('dark', DARK.charcoal, { id: 'B', title: 'Charcoal', good: 'Still black at first sight, with calm steps from the page to a window.', bad: 'Only a little lighter than it was.' }),
  ladder('dark', NOW, { id: 'C', title: 'Like a code editor', pick: true, good: 'The library uses it now. Every plane is one calm step lighter than the one below it, so nothing glows and nothing disappears.', bad: 'On a very good screen black is no longer black.' }),
  ladder('dark', DARK.graphite, { id: 'D', title: 'Graphite', good: 'The softest one, good in a bright room.', bad: 'Closer to gray than to black.' }),
]

const DARK_PILLS: readonly Version[] = [
  pill(PILLS.former, { id: 'A', title: 'As it was', good: 'The quietest one.', bad: 'The pill had the color of the card. Without its shadow only the dark track showed it.' }),
  pill(NOW, { id: 'B', title: 'Like a chosen row', pick: true, good: 'The library uses it now. One tone means chosen everywhere, in a list and in a track.', bad: 'One more gray on the card.' }),
  pill(PILLS.white, { id: 'C', title: 'White', good: 'Nobody misses it, and it works like the light mode turned around.', bad: 'As strong as the main button. Three switches on a screen are three lamps.' }),
]

const USES: readonly Version[] = [
  accented(NOW, { id: 'A', title: 'Everywhere, as it is now', good: 'One color says what to press, what is on and what is running.', bad: 'A strong accent on a wide button is loud, and with many switches the button no longer stands alone.' }),
  accented(ACCENT_USES.choices, { id: 'B', title: 'Choices and progress', pick: true, good: 'The main button is black and white, so it is strong without shouting. The color marks only what is on and what is running.', bad: 'The brand color of an app is not on its main button.' }),
  accented(ACCENT_USES.button, { id: 'C', title: 'Only the main button', good: 'The only spot of color is the next step.', bad: 'A switch and a progress bar lose their color, and the screen gets stern.' }),
  accented(ACCENT_USES.soft, { id: 'D', title: 'Everywhere, with a soft main button', good: 'The color is everywhere and nothing is loud.', bad: 'On yellow and green the word is hard to read, and the button is weaker than a gray one beside it.' }),
]

export function ColorVersions() {
  return (
    <div className="flex flex-col gap-16">
      <Versions name="pillar-color-light" question="Which white" text="Gray belongs on controls, not on large planes. All four are free of yellow. A version shown on the whole site stays until you press its button again or reload." versions={WHITES} />
      <Versions name="pillar-color-dark" question="How black" text="The former dark mode was too dark, so the library has C now. The others stand here to compare." versions={BLACKS} />
      <Versions name="pillar-color-dark-pill" question="The chosen one in the dark" text="A segment in a track and the fill of a slider." versions={DARK_PILLS} />
      <Versions name="pillar-color-accent" question="Where the accent goes" text="While your accent is black and white, the samples use violet." versions={USES} />
    </div>
  )
}
