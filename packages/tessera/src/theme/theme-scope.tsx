'use client'

import { createContext, useContext, useInsertionEffect, useLayoutEffect, type ReactNode } from 'react'
import type { Choices } from './choices'
import { followBrowser, giveChoices } from './page-theme'

type ThemeScopeProps = { readonly app: Choices; readonly children: ReactNode }

const NOBODY: readonly Choices[] = []

const AppsContext = createContext(NOBODY)

export function useApps(): readonly Choices[] {
  return useContext(AppsContext)
}

export function ThemeScope({ app, children }: ThemeScopeProps) {
  const around = useApps()
  useInsertionEffect(() => giveChoices(app), [app])
  useLayoutEffect(followBrowser, [])
  return <AppsContext value={[...around, app]}>{children}</AppsContext>
}
