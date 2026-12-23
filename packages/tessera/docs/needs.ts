import type { Need } from './api.ts'

export type Slot<Type> = {
  readonly type: Type
  readonly isRequired: boolean
}

export type Shape<Type> = ReadonlyMap<string, Slot<Type>>

type Fits<Type> = (given: Type, expected: Type) => boolean

export function readNeed<Type>(name: string, shapes: readonly Shape<Type>[], fits: Fits<Type>): Need {
  const isAsking = (shape: Shape<Type>): boolean => shape.get(name)?.isRequired === true
  const asking = shapes.filter(isAsking)
  const others = shapes.filter((shape) => !isAsking(shape))
  if (asking.length === 0) return 'never'
  if (others.length === 0) return 'always'
  const isAvoidable = asking.every((shape) => others.some((other) => fitsWithout(name, shape, other, fits)))
  return isAvoidable ? 'never' : 'sometimes'
}

function fitsWithout<Type>(name: string, shape: Shape<Type>, other: Shape<Type>, fits: Fits<Type>): boolean {
  return [...other].every(([key, expected]) => {
    const given = shape.get(key)
    if (key === name) return true
    if (!given) return !expected.isRequired
    return (given.isRequired || !expected.isRequired) && fits(given.type, expected.type)
  })
}
