import { readPillar } from '../pillar'
import { createPressBoard } from './press-board'
import { followKeys } from './press-keys'
import { followPointers } from './press-pointer'

type Watch = { users: number; readonly stop: () => void }

const watches = new WeakMap<Document, Watch>()

function followPresses(page: Document): () => void {
  const board = createPressBoard((element) => readPillar(element, '--ts-motion-press'))
  const listening = new AbortController()
  followPointers(page, board, listening.signal)
  followKeys(page, board, listening.signal)
  page.defaultView?.addEventListener('blur', board.liftAll, { signal: listening.signal })
  return () => {
    listening.abort()
    board.liftAll()
  }
}

export function watchPresses(page: Document): () => void {
  const watch = watches.get(page) ?? { users: 0, stop: followPresses(page) }
  watch.users += 1
  watches.set(page, watch)
  return () => {
    watch.users -= 1
    if (watch.users > 0) return
    watches.delete(page)
    watch.stop()
  }
}
