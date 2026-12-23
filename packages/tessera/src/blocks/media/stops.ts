export function writeStops(paints: readonly string[] | undefined): string | undefined {
  if (!paints) return undefined
  const last = paints.length - 1
  return paints
    .map((paint, place) => {
      if (place === 0) return `${paint} var(--_half)`
      return place === last ? `${paint} calc(100% - var(--_half))` : paint
    })
    .join(', ')
}
