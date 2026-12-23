'use client'

import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import { useEffect, useLayoutEffect, useState } from 'react'
import { listCaps } from '../../behavior/hotkey/caps'
import { useSystem } from '../../behavior/hotkey/hotkey'
import type { Tip } from '../../behavior/tip/find-tip'
import { followTips } from '../../behavior/tip/follow-tips'
import { Box } from '../../blocks/box/box'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Swap } from '../../blocks/swap/swap'
import { PlaceScope } from '../../theme/place'
import { Kbd } from '../kbd/kbd'
import { createTooltipDrive, isSameHolder, readRidePace, readStand, readTipTimes, type Stand, type TooltipDrive } from './tooltip-drive'

type Shown = Stand & { readonly tip: Tip; readonly isOpen: boolean }

export function SharedTooltip() {
  const [drive] = useState(createTooltipDrive)
  const { attach } = drive
  const shown = useSharedTip(drive)
  if (!shown) return null
  const { tip, near, place, isOpen } = shown
  return (
    <BaseTooltip.Root open={isOpen}>
      <BaseTooltip.Portal>
        <PlaceScope {...place} accent="ink">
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

function useSharedTip(drive: TooltipDrive): Shown | undefined {
  const [shown, setShown] = useState<Shown>()
  const tip = shown?.tip

  useEffect(() => {
    let last: Element | undefined
    return followTips(document, {
      readTimes: readTipTimes,
      covers: drive.covers,
      onShow(next) {
        if (!next?.anchor.isConnected) {
          setShown((now) => now && { ...now, isOpen: false })
          return
        }
        drive.leave(last !== undefined && isSameHolder(last, next.anchor))
        last = next.anchor
        setShown({ ...readStand(next.anchor), tip: next, isOpen: true })
      },
    })
  }, [drive])

  useLayoutEffect(() => {
    if (!tip) return undefined
    const frame = requestAnimationFrame(() => tip.anchor.isConnected && drive.arrive(readRidePace(tip.anchor)))
    return () => cancelAnimationFrame(frame)
  }, [drive, tip])

  return shown
}
