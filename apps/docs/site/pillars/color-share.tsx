'use client'

import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import type { Choices } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { Bullets } from '../page-parts'
import { Bench } from './bench'
import { ACCENT_USES, NOW, type Draft } from './color-drafts'
import { accentShare, shownShare } from './color-measure'
import { LibraryScene, type Dose } from './color-scenes'
import { ColorScope, usePageMode } from './color-scope'
import { Scope } from './paint'
import { Steps } from './steps'

// ── Constants ─────────────────────────────────────────────────────────────────

const SETTLED = 300
const MOST = 0.1
const COLORED: Choices['accent'] = 'violet'

type Portion = { readonly title: string; readonly text: string; readonly draft: Draft; readonly dose: Dose; readonly gray?: true }

const PORTIONS: readonly [Portion, ...Portion[]] = [
  { title: 'None', text: 'Calm, and black does all the work.', draft: NOW, dose: 'calm', gray: true },
  { title: 'The main button', text: 'One spot of color, and the eye finds the next step at once.', draft: ACCENT_USES.button, dose: 'calm' },
  { title: 'Choices and progress too', text: 'The color also says what is on and what is running. Everything else stays gray.', draft: NOW, dose: 'calm' },
  { title: 'Every button', text: 'Three main buttons are the same as none.', draft: NOW, dose: 'loud' },
  { title: 'Large planes', text: 'Something went wrong. The color means nothing any more, the chosen row is gone, and the eyes get tired.', draft: NOW, dose: 'flooded' },
]

const FIRST_SHOWN = 2

const PLACES = [
  { title: 'Here it may go', items: ['The one main button of a view.', 'What is on: a switch, a checked box, the chosen row.', 'What is running: a progress bar.', 'The ring around what the keyboard is on.', 'One short word, such as New.'] },
  { title: 'Here it never goes', items: ['A header, a side panel or a whole card.', 'A stripe along the side of a row or a card.', 'A sentence or a description.', 'A row of icons.', 'A second button next to the main one.'] },
] as const

// ── Reading ───────────────────────────────────────────────────────────────────

export function useSampleAccent(): Choices['accent'] {
  const { choices } = useTheme(mangashift)
  return choices.accent === 'contrast' ? COLORED : choices.accent
}

export function useAccentShare(host: RefObject<HTMLElement | null>): number | undefined {
  const [share, setShare] = useState<number>()

  useEffect(() => {
    const element = host.current
    if (!element) return
    let timer = 0
    const read = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setShare(accentShare(element)), SETTLED)
    }
    const resized = new ResizeObserver(read)
    const changed = new MutationObserver(read)
    resized.observe(element)
    changed.observe(element, { attributes: true, subtree: true })
    changed.observe(document.documentElement, { attributes: true })
    return () => {
      window.clearTimeout(timer)
      resized.disconnect()
      changed.disconnect()
    }
  }, [host])

  return share
}

export function ShareOfAccent({ share }: { readonly share: number | undefined }) {
  return (
    <dl className="flex flex-col">
      <dt>
        <Text variant="description">Accent in this sample</Text>
      </dt>
      <dd>{share === undefined ? '…' : shownShare(share)}</dd>
      <dd>
        <Text variant="description">{share !== undefined && share > MOST ? 'too much' : 'enough'}</Text>
      </dd>
    </dl>
  )
}

// ── Lesson ────────────────────────────────────────────────────────────────────

export function ColorShare() {
  const mode = usePageMode()
  const accent = useSampleAccent()
  const host = useRef<HTMLDivElement>(null)
  const share = useAccentShare(host)
  const [step, setStep] = useState(FIRST_SHOWN)
  const { draft, dose, gray } = PORTIONS[step] ?? PORTIONS[0]

  return (
    <div className="flex flex-col gap-8">
      <Bench
        drawing={
          <Scope className="overflow-clip" paint={{ borderRadius: '--ts-space-card', boxShadow: '--ts-depth-base-shadow' }}>
            <ColorScope ref={host} mode={mode} accent={gray ? 'contrast' : accent} values={draft.values} data-recipe="surface" data-variant="page">
              <Scope values={draft.inner}>
                <LibraryScene name="how much accent" dose={dose} />
              </Scope>
            </ColorScope>
          </Scope>
        }
      >
        <Steps steps={PORTIONS} step={step} onStepChange={setStep} />
        <ShareOfAccent share={gray ? 0 : share} />
        <Text as="p" variant="description">
          About seven tenths of a screen are the page, two are cards and controls, and at most one is the accent.
        </Text>
      </Bench>
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @lg:grid-cols-2">
          {PLACES.map(({ title, items }) => (
            <div key={title} className="flex flex-col gap-3">
              <Heading level={3}>{title}</Heading>
              <Bullets items={items} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
