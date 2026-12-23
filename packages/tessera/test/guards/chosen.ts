import { lineAt, type Source } from './sources'

const STATE = /\[data-chosen\]|\[aria-(?:pressed|checked|selected|current)[^\]]*\](?::where\(:not\(\[aria-current[^)]*\)\))?/g

export function findChosenProblems(sheets: readonly Source[], known: readonly string[], whole: string): string[] {
  const written = sheets.flatMap(({ path, text }) => [...text.matchAll(STATE)].map(({ 0: state, index }) => ({ state, path, line: lineAt(text, index) })))
  const missing = known.filter((state) => !written.some((one) => one.path === whole && one.state === state))
  return [
    ...written.filter(({ state }) => !known.includes(state)).map(({ state, path, line }) => `${path}:${line}: ${state} is a chosen thing for the style and not for the scripts`),
    ...missing.map((state) => `${whole}: ${state} is a chosen thing for the scripts and not for the style`),
  ]
}
