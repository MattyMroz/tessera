import { useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { createPageList } from './page-watch'

const seats = createPageList<object>()
const watchers = new Set<() => void>()

export function useFirstOnPage(): boolean {
  const [own] = useState(() => ({}))
  useLayoutEffect(() => takeSeat(own), [own])
  return useSyncExternalStore(
    watchSeats,
    () => (seats.list(document)[0] ?? own) === own,
    () => true,
  )
}

function takeSeat(own: object): () => void {
  const leave = seats.add(document, own)
  tellAll()
  return () => {
    leave()
    tellAll()
  }
}

function watchSeats(notify: () => void): () => void {
  watchers.add(notify)
  return () => watchers.delete(notify)
}

function tellAll(): void {
  for (const notify of watchers) notify()
}
