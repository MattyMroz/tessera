import { createElement, type ReactElement } from 'react'
import type { Choices } from './choices'
import { writeThemeScript } from './start-theme'

export function ThemeScript(initial: Choices): ReactElement {
  return createElement('script', { dangerouslySetInnerHTML: { __html: writeThemeScript(initial) } })
}
