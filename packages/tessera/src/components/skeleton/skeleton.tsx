'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { announce } from '../../behavior/announce'
import { useBusySign, type BusyTimes } from '../../behavior/busy'
import { readPillar } from '../../behavior/pillar'
import { BARE, flag, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Media } from '../../blocks/media/media'
import { wrapWords } from '../../blocks/text/words'

type SkeletonOwn = {
  readonly busy: boolean
  readonly label: string
  readonly children: ReactNode
}

export type SkeletonProps = NativeProps<'div', SkeletonOwn>

export function Skeleton({ busy, label, children, ...rest }: SkeletonProps) {
  const [isFirst, setFirst] = useState(true)
  if (!busy && isFirst) setFirst(false)
  const hasSign = useBusySign(busy, () => readBusyTimes(isFirst))
  const isWaiting = busy || hasSign
  useEffect(() => {
    if (hasSign) announce(label)
  }, [hasSign, label])
  return (
    <Media
      {...rest}
      {...BARE}
      as="div"
      shape="none"
      waiting={isWaiting}
      inert={isWaiting}
      aria-busy={isWaiting}
      data-starting-style={flag(isFirst && !hasSign)}
      drawing={
        <Group axis="column" gap="pad">
          {wrapWords(children)}
        </Group>
      }
    />
  )
}

function readBusyTimes(isFirst: boolean): BusyTimes {
  const root = document.documentElement
  return { wait: isFirst ? readPillar(root, '--ts-motion-busy-wait') : 0, stay: readPillar(root, '--ts-motion-busy-stay') }
}
