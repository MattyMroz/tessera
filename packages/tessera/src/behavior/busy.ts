import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { readPillar } from './pillar'

export type BusyTimes = { readonly wait: number; readonly stay: number }

export function countBusyTime(busy: boolean, shownAt: number | undefined, now: number, { wait, stay }: BusyTimes): number | undefined {
  if (busy) return shownAt === undefined ? wait : undefined
  return shownAt === undefined ? undefined : Math.max(0, shownAt + stay - now)
}

export function useBusySign(busy: boolean, readTimes: () => BusyTimes): boolean {
  const [isShown, setShown] = useState(false)
  const shownAt = useRef<number>(undefined)

  const turnSign = useEffectEvent((): ReturnType<typeof setTimeout> | undefined => {
    const time = countBusyTime(busy, shownAt.current, performance.now(), readTimes())
    if (time === undefined) return undefined
    return setTimeout(() => {
      shownAt.current = busy ? performance.now() : undefined
      setShown(busy)
    }, time)
  })

  useEffect(() => {
    const timer = turnSign()
    return () => clearTimeout(timer)
  }, [busy, isShown])

  return isShown
}

export function readBusyTimes(): BusyTimes {
  const root = document.documentElement
  return { wait: readPillar(root, '--ts-motion-busy-wait'), stay: readPillar(root, '--ts-motion-busy-stay') }
}

export function refuseClick(event: Pick<Event, 'preventDefault' | 'stopPropagation'>): void {
  event.preventDefault()
  event.stopPropagation()
}
