const STATE = 'data-state'

function stateOf(photo: HTMLImageElement): 'shown' | 'failed' {
  return photo.naturalWidth > 0 ? 'shown' : 'failed'
}

export function watchPhoto(photo: HTMLImageElement | null): (() => void) | undefined {
  const frame = photo?.parentElement
  if (!photo || !frame) return undefined
  const show = (): void => frame.setAttribute(STATE, stateOf(photo))
  const fail = (): void => frame.setAttribute(STATE, 'failed')
  if (photo.complete) show()
  else frame.setAttribute(STATE, 'waiting')
  photo.addEventListener('load', show)
  photo.addEventListener('error', fail)
  return () => {
    photo.removeEventListener('load', show)
    photo.removeEventListener('error', fail)
    frame.removeAttribute(STATE)
  }
}
