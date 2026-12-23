export function fillParts(share: number, parts: number): number {
  if (share <= 0 || share >= 1) return share
  return Math.min(parts - 1, Math.max(1, Math.round(share * parts))) / parts
}
