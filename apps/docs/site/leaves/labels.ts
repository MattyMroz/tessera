import type { LeavesLabels, LeavesPlace, LeavesSide } from '@mattymroz/tessera/leaves'

const SIDES: Readonly<Record<LeavesSide, string>> = { left: 'left of', right: 'right of', top: 'above', bottom: 'below' }

function where(place: LeavesPlace): string {
  if (place.kind === 'edge') return `is at the ${place.side} edge of the window`
  if (place.kind === 'into') return `is a tab beside ${place.near}`
  return place.kind === 'swap' ? `changed places with ${place.near}` : `is ${SIDES[place.side]} ${place.near}`
}

export const LABELS: LeavesLabels = {
  tabs: 'Panels',
  menu: 'Panel menu',
  moveLeft: 'Move left',
  moveRight: 'Move right',
  moveUp: 'Move up',
  moveDown: 'Move down',
  join: 'Add as a tab to',
  swap: 'Swap with',
  open: 'Open',
  close: 'Close',
  asTab: 'Tab',
  asSwap: 'Swap',
  dirty: (title) => `${title}, not saved`,
  moved: (title, place) => `${title} ${where(place)}`,
  opened: (title) => `${title} is open`,
  closed: (title) => `${title} is closed`,
}
