import { arrowPath } from '../tooltip/tip-arrow'

// ── Times ─────────────────────────────────────────────────────────────────────

export const PREVIEW_OPEN_DELAY = 500

export const PREVIEW_CLOSE_DELAY = 200

// ── Arrow ─────────────────────────────────────────────────────────────────────

const HALF = 100
const FAR = 10_000

export const ARROW_ROOM = 16

export const ARROW_VIEW = `${-HALF} ${-HALF} ${HALF + HALF} ${HALF + HALF}`

export const ARROW_SHAPE = arrowPath({ size: HALF, length: FAR, across: FAR, radius: 0, offset: FAR / 2, direction: 1 })
