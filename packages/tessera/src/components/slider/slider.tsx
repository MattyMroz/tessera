'use client'

import { useId, useRef, type ReactNode } from 'react'
import { joinIds, useField } from '../../behavior/field-scope'
import { useFormReset } from '../../behavior/form-reset'
import { findGroupSign } from '../../behavior/number-text'
import { useOff } from '../../behavior/off-scope'
import { focusGrip } from '../../behavior/slide/focus-grip'
import { useSlide } from '../../behavior/slide/use-slide'
import { BARE, flag, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Field, type FieldProps } from '../../blocks/field/field'
import { Text } from '../../blocks/text/text'
import { SliderTrack } from './slider-track'
import { useSliderValues, type SliderValues } from './slider-values'
import { SliderWords } from './slider-words'

type SliderOwn = SliderValues &
  Pick<FieldProps, 'aside'> & {
    readonly label: string
    readonly bare?: boolean | undefined
    readonly dots?: boolean | undefined
    readonly format?: ((value: number) => string) | undefined
    readonly hint?: ReactNode
    readonly name?: string | undefined
    readonly disabled?: boolean | undefined
    readonly children?: undefined
  }

export type SliderProps = NativeProps<'div', SliderOwn>

export function Slider(props: SliderProps) {
  const { native, names, limits, values, slide, settle, restore } = useSliderValues(props)
  const { ref, label, aside, bare, dots, format, hint, name, disabled, ...rest } = native
  const root = useRef<HTMLDivElement>(null)
  useFormReset(root, restore)
  const isOff = useOff(disabled)
  const { isInvalid, describedBy } = useField()
  const hintId = useId()
  const held = useSlide(root, { values, range: limits, disabled: isOff, onSlide: slide, onSettle: settle })
  const say = (value: number): string => format?.(value) ?? String(value)
  const shared = { label, names, limits, values, words: values.map((value) => say(value)), isOff }

  const write = (next: readonly number[]): void => {
    if (next.every((value, grip) => value === values[grip])) return
    slide(next)
    settle(next)
  }

  return (
    <Field
      {...rest}
      {...BARE}
      ref={root}
      aside={aside}
      data-disabled={flag(isOff)}
      label={!bare && <Text kind="label">{label}</Text>}
      value={!bare && <SliderWords {...shared} groupSign={findGroupSign(say, limits)} onWrite={write} onLeave={(grip) => root.current && focusGrip(root.current, grip)} />}
      control={
        <>
          <SliderTrack {...shared} ref={ref} held={held} dots={dots} isInvalid={isInvalid} describedBy={joinIds(isFilled(hint) && hintId, describedBy)} onWrite={write} />
          {name !== undefined && values.map((value, grip) => <input key={grip} type="hidden" name={name} value={value} disabled={isOff} />)}
        </>
      }
      hint={
        isFilled(hint) && (
          <Text id={hintId} as="p" kind="caption" quiet>
            {hint}
          </Text>
        )
      }
    />
  )
}
