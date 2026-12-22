export const CODE_LENGTH = 6

export function groupCells(length: number, groups: readonly number[] | undefined): readonly (readonly number[])[] {
  const cells = Array.from({ length }, (_, index) => index)
  const parts: (readonly number[])[] = []
  for (const size of groups ?? []) parts.push(cells.splice(0, Math.max(0, size)))
  return [...parts, cells].filter((part) => part.length > 0)
}
