import { useEffect, useEffectEvent, useSyncExternalStore } from 'react'
import { createPageList, sharePageWatch } from '../page-watch'
import { parseHotkey, type System } from './chord'
import { belongsToField, isPressed } from './press'

export type HotkeyUse = { readonly hotkey: string; readonly onPress: (event: KeyboardEvent) => void }

const MAC = /mac|iphone|ipad/i
const WINDOWS = /win/i
const TEXT_FIELD = "textarea, select, input:not([type='button'], [type='checkbox'], [type='color'], [type='file'], [type='radio'], [type='range'], [type='reset'], [type='submit'])"

const uses = createPageList<HotkeyUse>()

const watchKeys = sharePageWatch<Document>((page) => {
  const hear = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.repeat || event.isComposing) return
    if (belongsToField(event) && isTextField(event.composedPath()[0])) return
    const use = listHotkeys(page).findLast(({ hotkey }) => isPressed(event, hotkey, readSystem()))
    if (!use) return
    event.preventDefault()
    use.onPress(event)
  }
  page.addEventListener('keydown', hear)
  return () => page.removeEventListener('keydown', hear)
})

export function listHotkeys(page: Document): readonly HotkeyUse[] {
  return uses.list(page)
}

export function followHotkey(page: Document, use: HotkeyUse): () => void {
  parseHotkey(use.hotkey)
  const forget = uses.add(page, use)
  const stopWatch = watchKeys(page)
  return () => {
    forget()
    stopWatch()
  }
}

export function useHotkey(hotkey: string | undefined, onPress: (event: KeyboardEvent) => void): void {
  const press = useEffectEvent(onPress)
  useEffect(() => (hotkey === undefined ? undefined : followHotkey(document, { hotkey, onPress: (event) => press(event) })), [hotkey])
}

export function readSystem(): System {
  if (MAC.test(navigator.platform)) return 'mac'
  return WINDOWS.test(navigator.platform) ? 'windows' : 'linux'
}

export function useSystem(): System {
  return useSyncExternalStore(neverChange, readSystem, () => 'windows')
}

function neverChange(): () => void {
  return () => undefined
}

function isTextField(target: EventTarget | undefined): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || target.matches(TEXT_FIELD))
}
