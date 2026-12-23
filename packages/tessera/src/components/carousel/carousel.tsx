'use client'

import { useDirection } from '@base-ui/react/direction-provider'
import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import { Children, isValidElement, useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from 'react'
import { moveByKey, NOTHING_TYPED } from '../../behavior/collection'
import { Box } from '../../blocks/box/box'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Swap } from '../../blocks/swap/swap'
import { Text } from '../../blocks/text/text'
import { View, ViewDots } from '../../blocks/view/view'
import { Button } from '../button/button'
import { driveCarousel, type CarouselDrive } from './carousel-drive'
import { findThing } from './carousel-places'

type Led = {
  readonly value?: number | undefined
  readonly defaultValue?: number | undefined
  readonly onValueChange?: ((value: number) => void) | undefined
}

type CarouselOwn = Led & {
  readonly label: string
  readonly previousLabel: string
  readonly nextLabel: string
  readonly placeLabel: (place: number, count: number) => string
  readonly children: ReactNode
}

export type CarouselProps = NativeProps<'section', CarouselOwn>

type Travel = { readonly stops: readonly number[]; readonly near: number; readonly go: (index: number) => void }

type PlaceProps = Pick<CarouselOwn, 'placeLabel'> & { readonly at: number; readonly count: number; readonly onPick: (stop: number) => void }

const MOST_DOTS = 8
const NOTHING_TO_TYPE = { typed: NOTHING_TYPED, now: 0, typingPause: 0 } as const

export function Carousel(props: CarouselProps) {
  const { label, previousLabel, nextLabel, placeLabel, value, defaultValue, onValueChange, children, ...rest } = props
  const things = Children.toArray(children)
  const row = useRef<HTMLDivElement>(null)
  const { stops, near, go } = useTravel(row, things.length, { value, defaultValue, onValueChange })
  const [Back, Ahead] = useDirection() === 'rtl' ? [ChevronRight, ChevronLeft] : [ChevronLeft, ChevronRight]
  const [stop, count] = [stops[near] ?? 0, (stops.at(-1) ?? 0) + 1]
  const pick = (next: number): void => go(findThing(stops, next))
  const walk = (event: KeyboardEvent<HTMLDivElement>): void => {
    const to = event.target === event.currentTarget.firstElementChild ? findStop(event, stop, count) : undefined
    if (to === undefined) return
    event.preventDefault()
    pick(to)
  }
  return (
    <Group aria-label={label} {...rest} {...BARE} as="section" axis="column">
      <View axis="x" snap onKeyDown={walk}>
        <Group ref={row} align="stretch">
          {things.map((thing, index) => (
            <Group key={isValidElement(thing) ? thing.key : index} align="stretch" role="group" aria-label={placeLabel(index + 1, things.length)}>
              {thing}
            </Group>
          ))}
        </Group>
      </View>
      {count > 1 && (
        <Group align="center">
          <Group columns={['hug', 'fill', 'hug']}>
            <Button variant="soft" icon={<Back />} label={previousLabel} aria-disabled={stop === 0} onClick={() => stop > 0 && pick(stop - 1)} />
            <PlaceInRow at={stop} count={count} placeLabel={placeLabel} onPick={pick} />
            <Button variant="soft" icon={<Ahead />} label={nextLabel} aria-disabled={stop === count - 1} onClick={() => stop < count - 1 && pick(stop + 1)} />
          </Group>
        </Group>
      )}
      <Text spoken aria-live="polite">
        {count > 1 && placeLabel(stop + 1, count)}
      </Text>
    </Group>
  )
}

function findStop({ currentTarget, nativeEvent }: KeyboardEvent<HTMLDivElement>, at: number, count: number): number | undefined {
  const things = Array.from({ length: count }, () => ({ name: '', disabled: false }))
  const mirrored = getComputedStyle(currentTarget).direction === 'rtl'
  return moveByKey({ things, at, shape: { axis: 'row' }, mirrored, wraps: false, stroke: nativeEvent, ...NOTHING_TO_TYPE }).to
}

function PlaceInRow({ at, count, placeLabel, onPick }: PlaceProps) {
  if (count <= MOST_DOTS) return <ViewDots names={Array.from({ length: count }, (_, stop) => placeLabel(stop + 1, count))} at={at} onPick={onPick} />
  return (
    <Box look="bare" aria-hidden="true">
      <Text quiet numeric>
        <Swap longest={[placeLabel(count, count)]} align="center">
          {placeLabel(at + 1, count)}
        </Swap>
      </Text>
    </Box>
  )
}

function useTravel(row: RefObject<HTMLElement | null>, length: number, { value, defaultValue, onValueChange }: Led): Travel {
  const drive = useRef<CarouselDrive>(undefined)
  const [near, setNear] = useState(value ?? defaultValue ?? 0)
  const [stops, setStops] = useState<readonly number[]>(() => Array.from({ length }, (_, index) => index))
  const report = useEffectEvent((index: number) => onValueChange?.(index))
  const start = useEffectEvent((element: HTMLElement) =>
    driveCarousel(element, { first: Math.min(near, length - 1), onStops: setStops, onNear: setNear, onPlace: (index) => report(index) }),
  )
  useLayoutEffect(() => {
    if (!row.current || length === 0) return undefined
    drive.current = start(row.current)
    return drive.current.stop
  }, [row, length])
  useEffect(() => {
    if (value !== undefined) drive.current?.visit(value)
  }, [value])
  return { stops, near, go: (index) => drive.current?.go(index) }
}
