'use client'

import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import Star from 'lucide-react/icons/star'
import { useEffect, useEffectEvent, useRef, type ComponentProps } from 'react'
import { useControlled } from '../../behavior/controlled'
import { isRightToLeft } from '../../behavior/direction'
import { useFormReset } from '../../behavior/form-reset'
import { useOff } from '../../behavior/off-scope'
import { valueByKey } from '../../behavior/slide/way'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { PRESSED_MARK } from '../../blocks/mark/labelled-mark'
import { Mark } from '../../blocks/mark/mark'
import { focusStar, followStars } from './rating-drive'
import { shareOf } from './rating-values'

type RatingOwn = {
  readonly label: string
  readonly valueLabel: (value: number, count: number) => string
  readonly value?: number | undefined
  readonly defaultValue?: number | undefined
  readonly onValueChange?: ((value: number) => void) | undefined
  readonly count?: number | undefined
  readonly halves?: boolean | undefined
  readonly readOnly?: boolean | undefined
  readonly name?: string | undefined
  readonly required?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly children?: undefined
}

export type RatingProps = NativeProps<'div', RatingOwn>

type StarsToReadProps = Pick<RatingProps, 'label' | 'valueLabel'> & { readonly value: number; readonly count: number }

type StarsToChooseProps = Omit<RatingProps, 'readOnly' | 'count'> & { readonly count: number }

type StarProps = { readonly value: number; readonly label: string; readonly share: number }

type GroupKeys = NonNullable<ComponentProps<typeof BaseRadioGroup>['onKeyDown']>

const STARS = 5
const HALF = 0.5
const CLEARING: ReadonlySet<string> = new Set(['Backspace', 'Delete'])
const LOOK = { look: 'icon', height: 'inner', children: <Star /> } as const

export function Rating(props: RatingProps) {
  const { label, valueLabel, value, defaultValue, onValueChange, count, halves, readOnly, name, required, disabled, ...rest } = props
  const stars = { ...rest, label, valueLabel, count: count ?? STARS }
  if (readOnly) return <StarsToRead {...stars} value={value ?? defaultValue ?? 0} />
  return <StarsToChoose {...stars} {...{ value, defaultValue, onValueChange, halves, name, required, disabled }} />
}

function listShares(value: number, count: number): readonly number[] {
  return Array.from({ length: count }, (_, place) => shareOf(value, place))
}

function StarsToRead({ label, valueLabel, value, count, ...rest }: StarsToReadProps) {
  const reading = { 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': count, 'aria-valuenow': value, 'aria-valuetext': valueLabel(value, count) }
  return (
    <Group {...rest} {...BARE} role="meter" {...reading}>
      {listShares(value, count).map((share, place) => (
        <Mark key={place} {...LOOK} share={share} />
      ))}
    </Group>
  )
}

function StarsToChoose(props: StarsToChooseProps) {
  const { label, valueLabel, value, defaultValue, onValueChange, count, halves, name, required, disabled, ...rest } = props
  const row = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const isOff = useOff(disabled)
  const [chosen, choose] = useControlled(value, defaultValue ?? 0, onValueChange)
  useFormReset(input, () => choose(defaultValue ?? 0))
  const step = halves ? HALF : 1
  const readNow = useEffectEvent(() => ({ value: chosen, step, choose }))
  useEffect(() => (row.current && !isOff ? followStars(row.current, () => readNow()) : undefined), [count, isOff])

  const answerKey: GroupKeys = (event) => {
    const isMirrored = isRightToLeft(event.currentTarget)
    const next = CLEARING.has(event.key) ? 0 : valueByKey(event.key, isMirrored, false, chosen, { min: 0, max: count, step })
    if (next === undefined || isOff) return
    event.preventDefault()
    event.preventBaseUIHandler()
    choose(next)
    if (row.current) focusStar(row.current, next)
  }

  return (
    <BaseRadioGroup<number>
      {...rest}
      {...BARE}
      aria-label={label}
      value={chosen}
      onValueChange={choose}
      onKeyDown={answerKey}
      inputRef={input}
      name={name}
      required={required}
      disabled={isOff}
      render={<Group />}
    >
      <Group ref={row}>
        {listShares(chosen, count).map((share, place) => {
          const own = share > 0 && share < 1 ? chosen : place + 1
          return <StarToChoose key={place} value={own} label={valueLabel(own, count)} share={share} />
        })}
      </Group>
    </BaseRadioGroup>
  )
}

function StarToChoose({ value, label, share }: StarProps) {
  return (
    <BaseRadio.Root
      value={value}
      aria-label={label}
      onFocus={(event) => event.preventBaseUIHandler()}
      render={<Mark {...PRESSED_MARK} {...LOOK} share={share} />}
    />
  )
}
