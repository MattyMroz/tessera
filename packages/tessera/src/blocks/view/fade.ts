type FadeAxis = 'x' | 'y'

export function fade(axis: FadeAxis): { readonly 'data-fade': FadeAxis } {
  return { 'data-fade': axis }
}
