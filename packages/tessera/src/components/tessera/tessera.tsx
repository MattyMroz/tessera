'use client'

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { giveVoice } from '../../behavior/announce'
import { watchRemovedFocus } from '../../behavior/focus-after-removal'
import { readPillar } from '../../behavior/pillar'
import { watchPresses } from '../../behavior/press/press'
import { Text } from '../../blocks/text/text'
import { THEME, type Choices } from '../../theme/choices'
import { paintChoices, readSaved, startTheme } from '../../theme/start-theme'
import { ToastStack } from '../toast/toast-stack'
import { SharedTooltip } from '../tooltip/shared-tooltip'

export type TesseraProps = Choices & { readonly toastLabel?: string | undefined; readonly children: ReactNode }

function readVoiceStay(): number {
  return readPillar(document.documentElement, '--ts-motion-toast-stay')
}

export function Tessera({ toastLabel, children, ...initial }: TesseraProps) {
  const voice = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (!document.documentElement.hasAttribute('data-mode')) startTheme(initial, THEME, paintChoices, readSaved)
  })
  useLayoutEffect(() => watchPresses(document), [])
  useEffect(() => watchRemovedFocus(document), [])
  useEffect(() => (voice.current ? giveVoice(voice.current, readVoiceStay) : undefined), [])
  return (
    <>
      <ToastStack label={toastLabel} />
      {children}
      <Text ref={voice} spoken />
      <SharedTooltip />
    </>
  )
}
