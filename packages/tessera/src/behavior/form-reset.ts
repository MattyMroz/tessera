import { useEffect, useEffectEvent, type RefObject } from 'react'

export function useFormReset(field: RefObject<HTMLInputElement | null>, onReset: () => void): void {
  const answer = useEffectEvent(onReset)
  useEffect(() => {
    const form = field.current?.form
    if (!form) return undefined
    const listening = new AbortController()
    form.addEventListener('reset', () => answer(), { signal: listening.signal })
    return () => listening.abort()
  }, [field])
}
