type Standing = { readonly height?: number | undefined; readonly transitionStatus?: 'starting' | 'ending' | undefined }

type ToastPlace = { readonly index: number; readonly offset: number }

export function placeToasts(toasts: readonly Standing[]): readonly ToastPlace[] {
  let [index, offset] = [0, 0]
  return toasts.map(({ height, transitionStatus }) => {
    const place = { index, offset }
    if (transitionStatus === 'ending') return place
    index += 1
    offset += height ?? 0
    return place
  })
}
