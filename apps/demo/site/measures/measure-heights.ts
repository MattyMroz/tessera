import { areaOf, findName, isSame, splitLines, type Area, type Thing } from './thing'

export type Height = {
  readonly area: Area
  readonly around: Area
  readonly size: number
  readonly name: string | undefined
  readonly isNested: boolean
  readonly isTall: boolean
}

const CONTROLS: ReadonlySet<string> = new Set(['box', 'track', 'row', 'bar'])

export function isControl({ kind }: Pick<Thing, 'kind'>): boolean {
  return CONTROLS.has(kind)
}

export function listObstacles(thing: Thing): readonly Area[] {
  return isControl(thing) || thing.inside.length === 0 ? [thing.area] : thing.inside.flatMap(listObstacles)
}

export function measureHeights(container: Thing, control: Area | undefined): readonly Height[] {
  return splitLines(container.inside.filter(isControl))
    .flatMap(splitRuns)
    .flatMap((run) => {
      const [first] = run
      if (!first) return []
      const area = areaOf(run)
      const size = first.area.bottom - first.area.top
      return { area, around: control ?? area, size, name: findName(size, first.sizes.heights), isNested: control !== undefined, isTall: first.isTall }
    })
}

function splitRuns(line: readonly Thing[]): readonly (readonly Thing[])[] {
  const runs: Thing[][] = []
  for (const thing of line) {
    const run = runs.find(([first]) => first && isSame(first.area.top, thing.area.top) && isSame(first.area.bottom, thing.area.bottom))
    if (run) run.push(thing)
    else runs.push([thing])
  }
  return runs
}
