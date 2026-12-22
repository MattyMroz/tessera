import { followDrags } from '../../behavior/drag'

export const WHOLE = 100

const PRESS_STEP = 1
const PAGE_STEP = 10
const RTL = ':dir(rtl)'

function within(share: number): number {
  return Math.min(WHOLE, Math.max(0, share))
}

export function shareAt(x: number, box: Pick<DOMRect, 'left' | 'width'>, backwards: boolean): number {
  const share = within(((x - box.left) / box.width) * WHOLE)
  return Math.round(backwards ? WHOLE - share : share)
}

export function shareAfterKey(key: string, share: number, backwards: boolean): number | undefined {
  const way = backwards ? -1 : 1
  const steps: Readonly<Record<string, number>> = {
    ArrowRight: share + way * PRESS_STEP,
    ArrowLeft: share - way * PRESS_STEP,
    ArrowUp: share + PRESS_STEP,
    ArrowDown: share - PRESS_STEP,
    PageUp: share + PAGE_STEP,
    PageDown: share - PAGE_STEP,
    Home: 0,
    End: WHOLE,
  }
  const next = steps[key]
  return next === undefined ? undefined : within(next)
}

export function followEdge(frame: HTMLElement | null, onShare: (share: number) => void): (() => void) | undefined {
  if (!frame) return undefined
  return followDrags(frame, (event) => {
    const box = frame.getBoundingClientRect()
    const backwards = frame.matches(RTL)
    const show = ({ clientX }: PointerEvent): void => onShare(shareAt(clientX, box, backwards))
    show(event)
    return { move: show, end: () => {} }
  })
}

export function isBackwards(frame: Element): boolean {
  return frame.matches(RTL)
}
