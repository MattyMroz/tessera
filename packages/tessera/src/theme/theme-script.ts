import { createElement, type ReactElement } from 'react'
import { THEME, type Choices, type ThemeSettings } from './choices'
import { paintTheme, parseChoices, settleTheme } from './settle-theme'

export type ThemeScriptProps = Choices & { readonly nonce?: string | undefined }

const TEXT = `(${String(startTheme)})(${[JSON.stringify(THEME), String(parseChoices), String(settleTheme), String(paintTheme)].join(',')})`

export function ThemeScript({ nonce, ...app }: ThemeScriptProps): ReactElement {
  return createElement('script', { nonce, [THEME.scriptAttribute]: JSON.stringify(app), dangerouslySetInnerHTML: { __html: TEXT } })
}

function startTheme(settings: ThemeSettings, parse: typeof parseChoices, settle: typeof settleTheme, paint: typeof paintTheme): void {
  const app = parse(() => document.currentScript?.getAttribute(settings.scriptAttribute))
  const saved = parse(() => localStorage.getItem(settings.storageKey))
  paint(document.documentElement, settle([app, saved], matchMedia(settings.darkScreen).matches, settings), settings)
}
