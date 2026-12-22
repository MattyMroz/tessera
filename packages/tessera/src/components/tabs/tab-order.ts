export function heirOf(before: readonly string[], open: readonly string[], gone: string | undefined): string | undefined {
  const at = gone === undefined ? -1 : before.indexOf(gone)
  if (at < 0) return undefined
  const stays = (value: string): boolean => open.includes(value)
  return before.slice(at + 1).find(stays) ?? before.slice(0, at).findLast(stays)
}

export function wayInto(start: number, end: number, room: number, edge: number): number {
  if (start < edge) return start - edge
  return Math.max(0, Math.min(end - room + edge, start - edge))
}
