export function readInitials(name: string, most: 1 | 2): string {
  const words = name.trim().split(/\s+/)
  const letters = [words[0], words.length > 1 ? words.at(-1) : undefined].map((word) => [...(word ?? '')][0] ?? '')
  return letters.slice(0, most).join('').toLocaleUpperCase()
}
