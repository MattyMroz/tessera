import { useId } from 'react'
import { writeAriaHotkey } from './caps'
import { useHotkey, useSystem } from './hotkey'

export type ShortcutMarks = { readonly id?: string; readonly 'aria-keyshortcuts'?: string; readonly 'data-tip-shortcut'?: string }

const OUT_OF_REACH = "[inert], [hidden], [aria-hidden='true']"

export function useShortcut(shortcut: string | undefined, givenId: string | undefined): ShortcutMarks {
  const ownId = useId()
  const system = useSystem()
  const id = givenId ?? ownId
  useHotkey(shortcut, () => {
    const thing = document.getElementById(id)
    if (thing && !thing.closest(OUT_OF_REACH)) thing.click()
  })
  return shortcut === undefined ? {} : { id, 'aria-keyshortcuts': writeAriaHotkey(shortcut, system), 'data-tip-shortcut': shortcut }
}
