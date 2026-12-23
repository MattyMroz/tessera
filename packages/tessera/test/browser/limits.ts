import { readSpecification, readTables } from '../specification'
import { readNumber } from './number-formulas'

export type Limits = {
  readonly inkApca: number
  readonly quietRatio: number
  readonly quietApca: number
  readonly dangerRatio: number
  readonly pressedDangerRatio: number
  readonly lineRatio: number
  readonly hoverStep: number
  readonly pressStep: number
  readonly levelStep: number
  readonly whiteLettersBelow: number
  readonly palestAccent: number
  readonly darkestAccent: number
}

const RULE = 'B4'
const NAME = 'Para'

export function readLimits(): Limits {
  const rows = readTables(readSpecification()).find(({ rule, columns }) => rule === RULE && columns[0] === NAME)?.rows ?? []
  const read = (pair: string, limit: RegExp): number => {
    const text = rows.find(({ cells }) => cells[0]?.startsWith(pair))?.cells[1] ?? ''
    const amount = readNumber(limit.exec(text)?.[1] ?? '')
    if (amount === undefined) throw new Error(`The table of ${RULE} says "${text}" about "${pair}", which this test cannot read`)
    return amount
  }
  return {
    inkApca: read('tusz', /^APCA Lc (\d+)$/),
    quietRatio: read('cichy', /^([\d,]+) : 1 i APCA/),
    quietApca: read('cichy', /APCA Lc (\d+)$/),
    dangerRatio: read('czerwony napis', /^([\d,]+) : 1/),
    pressedDangerRatio: read('czerwony napis', /wciśnięcia ([\d,]+) : 1$/),
    lineRatio: read('pierścień', /^([\d,]+) : 1$/),
    hoverStep: read('najechanie i wybór', /^([\d,]+) jasności OKLab$/),
    pressStep: read('wciśnięcie', /^([\d,]+) jasności OKLab$/),
    levelStep: read('sąsiednie poziomy', /^([\d,]+) jasności OKLab albo krawędź$/),
    whiteLettersBelow: read('akcent, na którym napis', /^jasność OKLCH poniżej ([\d,]+)$/),
    darkestAccent: read('każdy akcent', /^jasność OKLCH od ([\d,]+) do/),
    palestAccent: read('każdy akcent', /do ([\d,]+)$/),
  }
}
