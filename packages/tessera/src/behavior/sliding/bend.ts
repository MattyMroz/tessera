export type Radii = { readonly foot: number; readonly corner: number }

export function bendAt(gap: number, { foot, corner }: Radii): Radii {
  const bent = Math.max(0, Math.min(foot, gap / 2))
  return { foot: bent, corner: Math.max(0, Math.min(corner, gap - bent)) }
}
