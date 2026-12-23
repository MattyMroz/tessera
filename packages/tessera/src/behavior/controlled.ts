import { useRef, useState } from 'react'

type Asked<Value> = { readonly over: Value; readonly next: Value }

export type Controlled<Value> = readonly [value: Value, change: (next: Value) => void, restore: () => void]

export function useControlled<Value>(
  value: Value | undefined,
  initial: Value,
  onChange: ((value: Value) => void) | undefined,
): Controlled<Value> {
  const [own, setOwn] = useState(initial)
  const asked = useRef<Asked<Value>>(undefined)
  const shown = value === undefined ? own : value

  const change = (next: Value): void => {
    const last = asked.current
    const awaited = last && Object.is(last.over, shown) ? last.next : shown
    if (Object.is(next, shown) && Object.is(next, awaited)) return
    asked.current = { over: shown, next }
    setOwn(() => next)
    onChange?.(next)
  }

  const restore = (): void => {
    asked.current = undefined
    setOwn(() => initial)
  }

  return [shown, change, restore]
}
