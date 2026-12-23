'use client'

import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import { useEffect, useLayoutEffect, useState } from 'react'
import { listCaps } from '../../behavior/hotkey/caps'
import { useSystem } from '../../behavior/hotkey/hotkey'
import { readPillar } from '../../behavior/pillar'
import { readFlightPace } from '../../behavior/sliding/read-pace'
import type { Tip } from '../../behavior/tip/find-tip'
import { followTips } from '../../behavior/tip/follow-tips'
import { Box } from '../../blocks/box/box'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Swap } from '../../blocks/swap/swap'
import { PlaceScope } from '../../theme/place'
import { Kbd } from '../kbd/kbd'
import { createTooltipDrive, isSameHolder, readAnchorPlace, readTipTimes, type TooltipDrive } from './tooltip-drive'

type Shown = { readonly tip: Tip | undefined; readonly isOpen: boolean }

const NOTHING: Shown = { tip: undefined, isOpen: false }

export function SharedTooltip() {
  const [drive] = useState(createTooltipDrive)
  const { attach } = drive
  const { tip, isOpen } = useSharedTip(drive)
  if (!tip) return null
  const near = readPillar(tip.anchor, '--ts-fit-near')
  return (
    <BaseTooltip.Root open={isOpen}>
      <BaseTooltip.Portal>
        <PlaceScope {...readAnchorPlace(tip.anchor)} accent="ink">
          <BaseTooltip.Positioner
            ref={attach}
            anchor={tip.anchor}
            side={tip.side}
            sideOffset={near}
            collisionPadding={near}
            render={<Layer place="tip" />}
          >
            <BaseTooltip.Popup {...LAYER_CONTENT} role="tooltip">
              <Swap align="center">
                <Capsule key={`${tip.label} ${tip.shortcut}`} {...tip} />
              </Swap>
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </PlaceScope>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  )
}

function Capsule({ label, shortcut }: Tip) {
  const system = useSystem()
  return (
    <Box look="solid" height="inner" lines="many" hug cellsEnd={shortcut !== undefined && <Kbd keys={listCaps(shortcut, system)} />}>
      {label}
    </Box>
  )
}

function useSharedTip(drive: TooltipDrive): Shown {
  const [shown, setShown] = useState(NOTHING)
  const { tip } = shown

  useEffect(() => {
    let last: Tip | undefined
    return followTips(document, {
      readTimes: readTipTimes,
      covers: drive.covers,
      onShow(next) {
        if (next) drive.leave(last !== undefined && isSameHolder(last.anchor, next.anchor))
        last = next ?? last
        setShown({ tip: last, isOpen: next !== undefined })
      },
    })
  }, [drive])

  useLayoutEffect(() => {
    if (!tip) return undefined
    const frame = requestAnimationFrame(() => drive.arrive(readFlightPace(tip.anchor)))
    return () => cancelAnimationFrame(frame)
  }, [drive, tip])

  return shown
}
