'use client'

import { Text } from '@mattymroz/tessera/text'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { THEME_CONFIG, type AccentColor, type NamedAccent } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { useRef, useState } from 'react'
import { AccentRow, FIRST_OWN, isNamedAccent } from './color-own'
import { ReaderScene } from './color-scenes'
import { ColorScope } from './color-scope'
import { Scope } from './paint'

// ── Constants ─────────────────────────────────────────────────────────────────

const { accentInput, customAccent } = THEME_CONFIG

const MODES = [
  { mode: 'light', title: 'Light' },
  { mode: 'dark', title: 'Dark' },
] as const

// ── Preview ───────────────────────────────────────────────────────────────────

export function ColorPreview() {
  const { choices } = useTheme(mangashift)
  const screens = useRef<HTMLDivElement>(null)
  const [picked, setPicked] = useState<NamedAccent | typeof customAccent>()
  const [own, setOwn] = useState<AccentColor>(FIRST_OWN)
  const pageOwn = isNamedAccent(choices.accent) || choices.accent === customAccent ? undefined : choices.accent

  const choose = (accent: NamedAccent | AccentColor) => {
    if (isNamedAccent(accent)) return setPicked(accent)
    setOwn(accent)
    setPicked(customAccent)
  }

  return (
    <div className="flex flex-col gap-card">
      <Scope
        ref={screens}
        className="@container overflow-clip"
        paint={{ borderRadius: '--ts-space-card', boxShadow: '--ts-depth-base-shadow' }}
        values={picked === customAccent ? { [accentInput]: own } : undefined}
      >
        <div className="grid @2xl:grid-cols-2">
          {MODES.map(({ mode, title }) => (
            <ColorScope key={mode} mode={mode} accent={picked} data-recipe="surface" data-variant="page" className="@container">
              <div className="flex flex-col gap-group p-card">
                <Text variant="label">{title}</Text>
                <ReaderScene name={title} />
              </div>
            </ColorScope>
          ))}
        </div>
      </Scope>
      <div className="@container">
        <AccentRow
          wide
          label="Accent of the preview"
          accent={picked ?? choices.accent}
          own={picked === undefined ? (pageOwn ?? own) : own}
          painted={() => screens.current}
          onChoose={choose}
        />
      </div>
    </div>
  )
}
