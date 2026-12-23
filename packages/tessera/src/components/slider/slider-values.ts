import { useControlled } from '../../behavior/controlled'
import { holdInRange, type Range } from '../../behavior/range'

export type SliderSpan = readonly [low: number, high: number]

type OneValue = {
  readonly range?: false | undefined
  readonly lowLabel?: undefined
  readonly highLabel?: undefined
  readonly value?: number | undefined
  readonly defaultValue?: number | undefined
  readonly onValueChange?: ((value: number) => void) | undefined
  readonly onValueCommit?: ((value: number) => void) | undefined
}

type TwoValues = {
  readonly range: true
  readonly lowLabel: string
  readonly highLabel: string
  readonly value?: SliderSpan | undefined
  readonly defaultValue?: SliderSpan | undefined
  readonly onValueChange?: ((value: SliderSpan) => void) | undefined
  readonly onValueCommit?: ((value: SliderSpan) => void) | undefined
}

export type SliderValues = Partial<Range> & (OneValue | TwoValues)

export type SliderLimits = Range & { readonly step: number }

type Own = keyof Range | keyof OneValue

type SliderState<Props> = {
  readonly native: Omit<Props, Own>
  readonly names: SliderNames
  readonly limits: SliderLimits
  readonly values: readonly number[]
  readonly slide: (values: readonly number[]) => void
  readonly settle: (values: readonly number[]) => void
  readonly reset: () => void
}

export type SliderNames = readonly [low: string, high: string] | undefined

export function useSliderValues<Props extends SliderValues>(props: Props): SliderState<Props> {
  const { min, max, step, range, lowLabel, highLabel, value, defaultValue, onValueChange, onValueCommit, ...native } = props
  const limits = { min: min ?? 0, max: max ?? 100, step: step ?? 1 }
  const first = toList(defaultValue) ?? (range ? [limits.min, limits.max] : [limits.min])

  const sayChange = ([low = 0, high = low]: readonly number[]): void => {
    if (range) onValueChange?.([low, high])
    else onValueChange?.(low)
  }
  const sayCommit = ([low = 0, high = low]: readonly number[]): void => {
    if (range) onValueCommit?.([low, high])
    else onValueCommit?.(low)
  }
  const [kept, keep] = useControlled(toList(value), first, sayChange)

  return {
    native,
    names: range ? [lowLabel, highLabel] : undefined,
    limits,
    values: kept.map((one) => holdInRange(one, limits)).toSorted((one, other) => one - other),
    slide: keep,
    settle: sayCommit,
    reset: () => keep(first),
  }
}

function toList(value: number | SliderSpan | undefined): readonly number[] | undefined {
  return typeof value === 'number' ? [value] : value
}
