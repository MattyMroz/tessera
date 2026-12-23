import { useEffect, useEffectEvent, useLayoutEffect, useRef, type RefObject } from 'react'

type PanelParts = { readonly opener: RefObject<HTMLButtonElement | null>; readonly panel: RefObject<HTMLDivElement | null> }

export function usePanel(isOpen: boolean, onFound: (() => void) | undefined): PanelParts {
  const opener = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const canBeFound = onFound !== undefined
  const open = useEffectEvent(() => onFound?.())

  useLayoutEffect(() => {
    const element = panel.current
    if (isOpen || !element) return
    if (element.contains(element.ownerDocument.activeElement)) opener.current?.focus()
    element.setAttribute('hidden', canBeFound ? 'until-found' : '')
  }, [isOpen, canBeFound])
  useEffect(() => {
    const listening = new AbortController()
    const answer = ({ target, currentTarget }: Event): void => {
      if (target === currentTarget) open()
    }
    panel.current?.addEventListener('beforematch', answer, { signal: listening.signal })
    return () => listening.abort()
  }, [])

  return { opener, panel }
}
