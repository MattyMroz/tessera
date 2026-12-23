'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { giveVoice } from '../../behavior/announce'
import { watchRemovedFocus } from '../../behavior/focus-after-removal'
import { readPillar } from '../../behavior/pillar'
import { watchPresses } from '../../behavior/press/press'
import { Text } from '../../blocks/text/text'
import { SharedTooltip } from '../tooltip/shared-tooltip'

export function PageThings() {
  const voice = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => watchPresses(document), [])
  useEffect(() => watchRemovedFocus(document), [])
  useEffect(() => (voice.current ? giveVoice(voice.current, readVoiceStay) : undefined), [])
  return (
    <>
      <Text ref={voice} spoken />
      <SharedTooltip />
    </>
  )
}

function readVoiceStay(): number {
  return readPillar(document.documentElement, '--ts-motion-toast-stay')
}
