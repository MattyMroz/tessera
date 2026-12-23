import type { Mark } from './selectors'

type Theme = {
  readonly choices: Readonly<Record<string, readonly string[]>>
  readonly defaults: Readonly<Record<string, string>>
}

export function findChoiceProblems({ choices, defaults }: Theme, marks: readonly Mark[], besides: readonly string[]): string[] {
  return Object.entries(choices).flatMap(([axis, values]) => {
    const styled = new Set(marks.flatMap(({ attribute, value }) => (attribute === `data-${axis}` && value !== undefined ? [value] : [])))
    const strange = [...styled].filter((value) => !values.includes(value) && !besides.includes(`${axis}=${value}`))
    const unstyled = values.filter((value) => !styled.has(value) && value !== defaults[axis])
    return [
      ...strange.map((value) => `${axis}: the pillars know ${value}, the choices do not`),
      ...unstyled.map((value) => `${axis}: the choices have ${value}, no pillar does`),
    ]
  })
}
