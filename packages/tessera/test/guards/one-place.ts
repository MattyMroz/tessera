import { lineAt, type Source } from './sources'

export type Fact = { readonly name: string; readonly written: RegExp; readonly place: string }

export function findCopies(sources: readonly Source[], facts: readonly Fact[]): string[] {
  return facts.flatMap(({ name, written, place }) => {
    const found = sources.flatMap(({ path, text }) => [...text.matchAll(written)].map(({ index }) => ({ path, line: lineAt(text, index) })))
    const copies = found.filter(({ path }) => path !== place).map(({ path, line }) => `${path}:${line}: ${name} already stands in ${place}, take it from there`)
    return found.some(({ path }) => path === place) ? copies : [...copies, `${place}: ${name} does not stand here any more`]
  })
}
