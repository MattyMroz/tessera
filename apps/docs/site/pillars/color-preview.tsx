'use client'

import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { Text } from '@mattymroz/tessera/text'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { isAccentColor, type AccentColor, type Choices } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { useState } from 'react'
import { Scope } from './paint'
import { OwnColor } from './color-own'
import { ReaderScene } from './color-scenes'
import { ColorScope } from './color-scope'

const MODES = [
  { mode: 'light', title: 'Light' },
  { mode: 'dark', title: 'Dark' },
] as const

const FIRST_OWN: AccentColor = '#ff5c35'

function isNamed(accent: string): accent is keyof typeof ACCENT_COLORS {
  return Object.hasOwn(ACCENT_COLORS, accent)
}

export function ColorPreview() {
  const { choices } = useTheme(mangashift)
  const [picked, setPicked] = useState<Choices['accent']>()
  const [own, setOwn] = useState<AccentColor>(FIRST_OWN)
  const accent = picked ?? choices.accent

  const pickOwn = (color: string) => {
    if (!isAccentColor(color)) return
    setOwn(color)
    setPicked(color)
  }

  return (
    <div className="flex flex-col gap-card">
      <Scope className="@container overflow-clip" paint={{ borderRadius: '--ts-space-card', boxShadow: '--ts-depth-base-shadow' }}>
        <div className="grid @2xl:grid-cols-2">
          {MODES.map(({ mode, title }) => (
            <ColorScope key={mode} mode={mode} accent={accent} data-recipe="surface" data-variant="page" className="@container">
              <div className="flex flex-col gap-group p-card">
                <Text variant="label">{title}</Text>
                <ReaderScene name={title} />
              </div>
            </ColorScope>
          ))}
        </div>
      </Scope>
      <div className="flex flex-wrap items-center gap-card">
        <SwatchGroup aria-label="Accent of the preview" value={accent} onValueChange={(value) => setPicked(isNamed(value) ? value : undefined)}>
          {Object.entries(ACCENT_COLORS).map(([name, color]) => (
            <Swatch key={name} value={name} color={color} aria-label={name} />
          ))}
        </SwatchGroup>
        <OwnColor color={own} chosen={picked === own} onChoose={pickOwn} />
      </div>
    </div>
  )
}
