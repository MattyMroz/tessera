'use client'

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from 'react'
import { isRightToLeft } from '../direction'
import { readPillar } from '../pillar'
import { followSubmenus } from './follow-submenus'
import { createSubmenus, type Submenus } from './submenus'

export type Submenu = {
  readonly isOpen: boolean
  readonly attach: (trigger: HTMLElement | null) => void
  readonly change: (open: boolean, reason: string) => void
  readonly stepBack: (event: KeyboardEvent<HTMLElement>) => void
}

const SubmenusContext = createContext<Submenus | undefined>(undefined)

const LED_BY_THE_POINTER: ReadonlySet<string> = new Set(['focus-out', 'sibling-open', 'trigger-press', 'trigger-hover'])

export function SubmenuScope({ list, children }: { readonly list: HTMLElement | null; readonly children: ReactNode }) {
  const [submenus] = useState(createSubmenus)
  useEffect(() => {
    if (!list) return undefined
    return followSubmenus(list, { submenus, readWait: () => readPillar(list, '--ts-motion-submenu-wait'), readSlack: () => readPillar(list, '--ts-size-slack') })
  }, [list, submenus])
  return <SubmenusContext value={submenus}>{children}</SubmenusContext>
}

export function useSubmenu(): Submenu {
  const submenus = useContext(SubmenusContext)
  if (!submenus) throw new Error('A submenu has to stand in a menu')
  const [trigger, attach] = useState<HTMLElement | null>(null)
  const isOpen = useSyncExternalStore(
    submenus.follow,
    () => trigger !== null && submenus.opened() === trigger,
    () => false,
  )
  return {
    isOpen,
    attach,
    change(open, reason) {
      if (!trigger) return
      if (open) submenus.open(trigger)
      else if (!LED_BY_THE_POINTER.has(reason)) submenus.close(trigger)
    },
    stepBack(event) {
      const back = isRightToLeft(event.currentTarget) ? 'ArrowRight' : 'ArrowLeft'
      if (event.key !== back || !isOpen) return
      event.preventDefault()
      event.stopPropagation()
      submenus.close(event.currentTarget)
    },
  }
}
