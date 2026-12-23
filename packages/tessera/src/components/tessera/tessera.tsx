'use client'

import { useLayoutEffect, type ReactNode } from 'react'
import { watchPresses } from '../../behavior/press/press'
import { THEME, type Choices } from '../../theme/choices'
import { paintChoices, readSaved, startTheme } from '../../theme/start-theme'

export type TesseraProps = Choices & { readonly children: ReactNode }

export function Tessera({ children, ...initial }: TesseraProps) {
  useLayoutEffect(() => {
    if (!document.documentElement.hasAttribute('data-mode')) startTheme(initial, THEME, paintChoices, readSaved)
  })
  useLayoutEffect(() => watchPresses(document), [])
  return children
}
