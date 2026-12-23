import { readSheet } from './css'
import { listEndings } from './selectors'
import type { Source } from './sources'

const CUTS = /^(?:text-overflow|-webkit-line-clamp)$/

export function findUnreadPlaces(sheets: readonly Source[], places: readonly string[]): string[] {
  return sheets.flatMap((sheet) =>
    readSheet(sheet)
      .declarations.filter(({ property }) => CUTS.test(property))
      .flatMap(({ line, around }) => listEndings(around.at(-1) ?? '').map((ending) => ({ line, ending })))
      .filter(({ ending }) => !places.some((place) => ending.includes(place)))
      .map(({ line, ending }) => `${sheet.path}:${line}: ${ending} cuts its words, but the tooltip never looks there`),
  )
}
