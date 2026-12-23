import { sharePageWatch } from '../page-watch'
import { readPillar } from '../pillar'
import { createPressBoard } from './press-board'
import { followKeys } from './press-keys'
import { followPointers } from './press-pointer'

export const watchPresses = sharePageWatch((page: Document) => {
  const board = createPressBoard((element) => readPillar(element, '--ts-motion-press'))
  const listening = new AbortController()
  followPointers(page, board, listening.signal)
  followKeys(page, board, listening.signal)
  page.defaultView?.addEventListener('blur', board.liftAll, { signal: listening.signal })
  return () => {
    listening.abort()
    board.liftAll()
  }
})
