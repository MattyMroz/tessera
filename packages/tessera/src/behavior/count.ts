export const MOST_COUNTED = 99

export function writeCount(count: number): string {
  return count > MOST_COUNTED ? `${MOST_COUNTED}+` : String(count)
}
