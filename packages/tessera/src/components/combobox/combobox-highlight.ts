'use client'

import { useLayoutEffect, useState, type RefCallback } from 'react'
import type { PillSelect } from '../../sliding/pill'

const HIGHLIGHT = 'data-highlighted'

export function useHighlight(select: PillSelect): RefCallback<HTMLElement> {
  const [list, setList] = useState<HTMLElement | null>(null)

  useLayoutEffect(() => {
    if (!list) return
    const follow = (): void => select(list.querySelector<HTMLElement>(`[${HIGHLIGHT}]`), null)
    const changes = new MutationObserver(follow)
    changes.observe(list, { subtree: true, childList: true, attributes: true, attributeFilter: [HIGHLIGHT] })
    follow()
    return () => changes.disconnect()
  }, [list, select])

  return setList
}
