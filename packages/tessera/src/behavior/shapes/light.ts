const END_OF_WAY = '--_far'

export function joinLight(beam: HTMLElement): void {
  const [run] = beam.getAnimations()
  const place = beam.parentElement?.getBoundingClientRect()
  if (!run || !place) return
  const isMirrored = getComputedStyle(beam).direction === 'rtl'
  const passed = isMirrored ? innerWidth - place.right : place.left
  const turn = Number(run.effect?.getComputedTiming().duration)
  beam.style.setProperty(END_OF_WAY, `${innerWidth}px`)
  run.startTime = (passed / (innerWidth + beam.offsetWidth) - 1) * turn
}
