export const VIEW_AXES = ['x', 'y'] as const

type FadeAxis = (typeof VIEW_AXES)[number]

export function fade(axis: FadeAxis): { readonly 'data-fade': FadeAxis } {
  return { 'data-fade': axis }
}
