'use client'

import { useRef } from 'react'
import { useFormReset } from '../../behavior/form-reset'

type SliderFormProps = { readonly name: string; readonly values: readonly number[]; readonly isOff: boolean; readonly onReset: () => void }

export function SliderForm({ name, values, isOff, onReset }: SliderFormProps) {
  const field = useRef<HTMLInputElement>(null)
  useFormReset(field, onReset)
  return values.map((value, grip) => (
    <input key={grip} ref={grip === 0 ? field : undefined} type="hidden" name={name} value={value} disabled={isOff} />
  ))
}
