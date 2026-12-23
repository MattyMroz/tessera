'use client'

import ChevronsLeftRight from 'lucide-react/icons/chevrons-left-right'
import { useEffect, useEffectEvent, useRef, type KeyboardEvent, type RefObject } from 'react'
import { useControlled } from '../../behavior/controlled'
import { isRightToLeft } from '../../behavior/direction'
import { passFocusToGrip } from '../../behavior/slide/focus-grip'
import { valueByKey } from '../../behavior/slide/way'
import { Box } from '../../blocks/box/box'
import { PRESSED } from '../../blocks/cell/cell'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Media } from '../../blocks/media/media'
import { Text } from '../../blocks/text/text'
import { Picture } from '../picture/picture'
import { followLine, type LineNow } from './image-compare-drive'

export type ComparedPicture = { readonly src: string | undefined; readonly alt: string; readonly title?: string | undefined }

type ImageCompareOwn = {
  readonly label: string
  readonly before: ComparedPicture
  readonly after: ComparedPicture
  readonly ratio: number
  readonly value?: number | undefined
  readonly defaultValue?: number | undefined
  readonly onValueChange?: ((value: number) => void) | undefined
  readonly onValueCommit?: ((value: number) => void) | undefined
  readonly children?: undefined
}

export type ImageCompareProps = NativeProps<'div', ImageCompareOwn>

type LineGripProps = { readonly label: string; readonly share: number; readonly start: number; readonly onWrite: (share: number) => void }

const MIDDLE = 0.5
const PERCENTS = { min: 0, max: 100, step: 1 } as const

export function ImageCompare(props: ImageCompareProps) {
  const { label, before, after, ratio, value, defaultValue, onValueChange, onValueCommit, ...rest } = props
  const start = defaultValue ?? MIDDLE
  const [share, move] = useControlled(value, start, onValueChange)
  const settle = (last: number): void => onValueCommit?.(last)
  const frame = useLine({ share, move, settle })
  const write = (next: number): void => {
    move(next)
    settle(next)
  }
  return (
    <Group {...rest} {...BARE} axis="column" gap="gap">
      <Media
        ref={frame}
        as="div"
        tabIndex={-1}
        ratio={ratio}
        share={share}
        photo={<Picture src={before.src} alt={before.alt} ratio={ratio} />}
        fallback={<Picture src={after.src} alt={after.alt} ratio={ratio} />}
        grip={<LineGrip label={label} share={share} start={start} onWrite={write} />}
      />
      {[before.title, after.title].some(isFilled) && (
        <Group spread>
          <Text kind="caption" quiet>
            {before.title}
          </Text>
          <Text kind="caption" quiet>
            {after.title}
          </Text>
        </Group>
      )}
    </Group>
  )
}

function LineGrip({ label, share, start, onWrite }: LineGripProps) {
  const percent = Math.round(share * PERCENTS.max)
  const answerKey = (event: KeyboardEvent<HTMLElement>): void => {
    const isMirrored = isRightToLeft(event.currentTarget)
    const next = valueByKey(event.key, isMirrored, event.shiftKey, percent, PERCENTS)
    if (next === undefined) return
    event.preventDefault()
    onWrite(next / PERCENTS.max)
  }
  return (
    <Box
      look="raised"
      icon={<ChevronsLeftRight />}
      {...PRESSED}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={PERCENTS.min}
      aria-valuemax={PERCENTS.max}
      aria-valuenow={percent}
      onKeyDown={answerKey}
      onDoubleClick={() => onWrite(start)}
    />
  )
}

function useLine(now: LineNow): RefObject<HTMLDivElement | null> {
  const frame = useRef<HTMLDivElement>(null)
  const readNow = useEffectEvent(() => now)
  useEffect(() => {
    if (!frame.current) return undefined
    const stops = [followLine(frame.current, () => readNow()), passFocusToGrip(frame.current, () => 0)]
    return () => {
      for (const stop of stops) stop()
    }
  }, [])
  return frame
}
