const LONGEST = 160
const WHO_THROWS = /^(?:Uncaught |clock\.\w+: |\w*Error: )*/
const problems = new Set<string>()

export function note(who: string, words: string): void {
  problems.add(`${who} "${words.split('\n')[0]?.replace(WHO_THROWS, '').slice(0, LONGEST)}"`)
}

export function takeProblems(): string[] {
  const said = [...problems]
  problems.clear()
  return said
}

export function watchProblems(): void {
  const { error: say } = console
  console.error = (...words: unknown[]) => {
    note('the console says', fillIn(words))
    say(...words)
  }
  window.addEventListener('error', ({ message }) => note('the page throws', message))
  window.addEventListener('unhandledrejection', ({ reason }) => note('nobody takes the error', String(reason)))
}

function fillIn([first, ...rest]: readonly unknown[]): string {
  const values = rest.map(String)
  return String(first).replaceAll('%s', () => values.shift() ?? '')
}
