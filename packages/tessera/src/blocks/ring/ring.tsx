export const RING_PLACES = ['around', 'inside', 'edge'] as const

type RingPlace = (typeof RING_PLACES)[number]

export function ring(place: RingPlace): { readonly 'data-ring': RingPlace } {
  return { 'data-ring': place }
}
