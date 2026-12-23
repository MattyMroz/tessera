'use client'

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { giveVoice } from '../../behavior/announce'
import { usePageDirection } from '../../behavior/direction'
import { watchRemovedFocus } from '../../behavior/focus-after-removal'
import { LinkScope, type LinkComponent } from '../../behavior/link-scope'
import { readPillar } from '../../behavior/pillar'
import { watchPresses } from '../../behavior/press/press'
import { Text } from '../../blocks/text/text'
import { THEME, type Choices } from '../../theme/choices'
import { PlaceScope } from '../../theme/place'
import { paintChoices, readSaved, startTheme } from '../../theme/start-theme'
import { SharedTooltip } from '../tooltip/shared-tooltip'

export type TesseraProps = Choices & { readonly link?: LinkComponent | undefined; readonly children: ReactNode }

function readVoiceStay(): number {
  return readPillar(document.documentElement, '--ts-motion-toast-stay')
}

export function Tessera({ link, children, ...initial }: TesseraProps) {
  const voice = useRef<HTMLSpanElement>(null)
  const direction = usePageDirection()
  useLayoutEffect(() => {
    if (!document.documentElement.hasAttribute('data-mode')) startTheme(initial, THEME, paintChoices, readSaved)
  })
  useLayoutEffect(() => watchPresses(document), [])
  useEffect(() => watchRemovedFocus(document), [])
  useEffect(() => (voice.current ? giveVoice(voice.current, readVoiceStay) : undefined), [])
  return (
    <LinkScope link={link}>
      <PlaceScope dir={direction}>
        {children}
        <Text ref={voice} spoken />
        <SharedTooltip />
      </PlaceScope>
    </LinkScope>
  )
}
