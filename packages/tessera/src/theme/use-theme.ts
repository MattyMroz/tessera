'use client'

import { useSyncExternalStore } from 'react'
import { THEME, type Choices } from './choices'
import { choose, readFacts, watchFacts, type ThemeFacts } from './page-theme'
import { settleTheme, type Theme } from './settle-theme'
import { useApps } from './theme-scope'

export type ThemeControl = Theme & { readonly choose: (change: Choices) => void }

const ON_SERVER: ThemeFacts = { script: {}, saved: {}, isDark: false }

export function useTheme(): ThemeControl {
  const apps = useApps()
  const { script, saved, isDark } = useSyncExternalStore(watchFacts, readFacts, () => ON_SERVER)
  return { ...settleTheme([script, ...apps, saved], isDark, THEME), choose }
}
