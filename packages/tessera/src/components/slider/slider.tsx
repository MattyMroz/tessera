'use client'

import { useId, useRef, type ReactNode } from 'react'
import { joinIds, useField } from '../../behavior/field-scope'
import { useFormReset } from '../../behavior/form-reset'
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
  const { label, aside, bare, dots, format, hint, name, disabled, ...rest } = native
  const track = useRef<HTMLDivElement>(null)
  useFormReset(track, restore)
  const isOff = useOff(disabled)
  const { isInvalid, describedBy } = useField()
  const hintId = useId()
  const held = useSlide(track, { values, range: limits, disabled: isOff, onSlide: slide, onSettle: settle })
  const shared = { label, names, limits, values, words: values.map((value) => format?.(value) ?? String(value)), isOff }

  const write = (next: readonly number[]): void => {
    slide(next)
    settle(next)
  }

  return (
    <Field
      {...rest}
      {...BARE}
      aside={aside}
      data-disabled={flag(isOff)}
      label={!bare && <Text kind="label">{label}</Text>}
      value={!bare && <SliderWords {...shared} onWrite={write} onLeave={(grip) => track.current && focusGrip(track.current, grip)} />}
      control={
        <>
          <SliderTrack {...shared} ref={track} held={held} dots={dots} isInvalid={isInvalid} describedBy={joinIds(isFilled(hint) && hintId, describedBy)} onWrite={write} />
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
