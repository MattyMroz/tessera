import { isRightToLeft } from '../../behavior/direction'
import { followDrags, type DragStart } from '../../behavior/drag'
import { readPillar } from '../../behavior/pillar'

export type LineNow = {
  readonly share: number
  readonly move: (share: number) => void
  readonly settle: (share: number) => void
}

const PACE = '--ts-motion-move'
const GRIP = "[role='slider']"

export function followLine(frame: HTMLElement, readNow: () => LineNow): () => void {
  const grip = frame.querySelector<HTMLElement>(GRIP)
  const stopGrip = grip && followDrags(grip, createDrag(frame, true, readNow))
  const stopFrame = followDrags(frame, createDrag(frame, false, readNow))
  return () => {
    stopGrip?.()
    stopFrame()
  }
}

function createDrag(frame: HTMLElement, isGrabbed: boolean, readNow: () => LineNow): DragStart {
  return (press) => {
    const { left, right, width } = frame.getBoundingClientRect()
    if (width === 0) return undefined
    const { share: start } = readNow()
    const isMirrored = isRightToLeft(frame)
    const away = isGrabbed ? press.clientX - (isMirrored ? right - start * width : left + start * width) : 0
    const slack = readPillar(frame, '--ts-size-slack')
    const landing = press.timeStamp + (isGrabbed ? 0 : readPillar(frame, PACE))
    let last = start
    let hasMoved = false

    const follow = ({ clientX, timeStamp }: PointerEvent): void => {
      const x = clientX - away
      frame.style.setProperty(PACE, `${Math.max(0, landing - timeStamp)}ms`)
      last = Math.min(1, Math.max(0, (isMirrored ? right - x : x - left) / width))
      readNow().move(last)
    }

    if (press.pointerType !== 'touch' && !isGrabbed) follow(press)
    return {
      move(event) {
        hasMoved ||= Math.abs(event.clientX - press.clientX) > slack
        if (hasMoved || !isGrabbed) follow(event)
      },
      end(how) {
        if (how === 'released' && !hasMoved && !isGrabbed) follow(press)
        frame.style.removeProperty(PACE)
        if (last === start) return
        if (how === 'released') readNow().settle(last)
        else readNow().move(start)
      },
    }
  }
}
