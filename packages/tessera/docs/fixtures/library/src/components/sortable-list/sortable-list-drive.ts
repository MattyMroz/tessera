export type Moment = 'lifted' | 'moved' | 'dropped' | 'returned'

export function nameMoment(place: number): Moment {
  return place === 0 ? 'lifted' : 'moved'
}
