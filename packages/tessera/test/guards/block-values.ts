import { readSheet } from './css'
import type { Source } from './sources'

const COLOR_NAMES = `aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue
  chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki
  darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise
  darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod
  gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue
  lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray
  lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple
  mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite
  navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink
  plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue
  slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow
  yellowgreen accentcolor accentcolortext activetext buttonborder buttonface buttontext canvas canvastext fieldtext graytext highlight
  highlighttext linktext marktext selecteditem selecteditemtext visitedtext`.split(/\s+/)

const NOT_A_VALUE = /"[^"]*"|'[^']*'|url\([^)]*\)|--[\w-]+/g
const COLOR = new RegExp(`#[\\da-f]{3,8}\\b|\\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|light-dark)\\(|(?<![\\w-])(?:${COLOR_NAMES.join('|')})(?![\\w-])`, 'gi')
const CURVE = /(?<![\w-])(?:ease(?:-in)?(?:-out)?(?![\w-])|cubic-bezier\(|linear\()/g
const NUMBER = /(?<![\w.#-])[+-]?((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)([a-z]+|%)?/gi
const TWICE_OR_HALF = /[*/] -?2(?![\w.%])|(?<![\w.])2 \*/g
const WIDTH = /--ts-layout-([\w-]+): min\(var\(--ts-size-cell\) \* ([\d.]+),/g
const GRID_LINE = /^grid-(?:area|row|column)(?:-start|-end)?$/
const PERCENTS = new Set([0, 50, 100])
const TIMES = new Set(['s', 'ms'])
const OWN_MEASURES = new Set(['cap', 'em', 'lh', 'fr', 'turn'])
const RIGHT_ANGLE = 90
const ONLY_WITH_PREFIX = 'user-select'
const LONGEST_BLOCK = 300
const LONGEST_FLOOR = 3000

export function readThresholds(layout: Source, names: readonly string[]): ReadonlySet<number> {
  return new Set([...layout.text.matchAll(WIDTH)].filter(([, name = '']) => names.includes(name)).map(([, , times]) => Number(times)))
}

export function findLooseValues(source: Source, thresholds: ReadonlySet<number>): string[] {
  const { declarations, preludes, statements } = readSheet(source)
  const conditions = [...preludes, ...statements].filter(({ text }) => text.startsWith('@') || /^[\d.]+%/.test(text))
  return [
    ...declarations.flatMap(({ line, property, value }) => judgeValue(value, property).map((problem) => `${source.path}:${line}: ${property} has ${problem}`)),
    ...conditions.flatMap(({ line, text }) => judgeCondition(text, thresholds).map((problem) => `${source.path}:${line}: ${text} has ${problem}`)),
  ]
}

export function findWithoutPrefix(source: Source): string[] {
  const { declarations } = readSheet(source)
  return declarations.flatMap(({ line, property, value }, index) => {
    const before = declarations[index - 1]
    const isPaired = before?.property === `-webkit-${property}` && before.value === value
    return property !== ONLY_WITH_PREFIX || isPaired ? [] : [`${source.path}:${line}: ${property} stands without -webkit-${property}, the only name Safari knows`]
  })
}

export function findLongBlocks(sources: readonly Source[]): string[] {
  const lengths = sources.map(({ path, text }) => ({ path, lines: text.trimEnd().split('\n').length }))
  const all = lengths.reduce((sum, { lines }) => sum + lines, 0)
  return [
    ...lengths.filter(({ lines }) => lines > LONGEST_BLOCK).map(({ path, lines }) => `${path} has ${lines} lines, more than ${LONGEST_BLOCK}`),
    ...(all > LONGEST_FLOOR ? [`all blocks together have ${all} lines, more than ${LONGEST_FLOOR}`] : []),
  ]
}

function judgeValue(value: string, property: string): string[] {
  const words = value.replace(NOT_A_VALUE, ' ')
  const colors = (words.match(COLOR) ?? []).map((color) => `the color ${color.replace('(', '()')}`)
  const curves = (words.match(CURVE) ?? []).map((curve) => `the curve ${curve.replace('(', '()')}`)
  return [...colors, ...curves, ...judgeNumbers(words, !GRID_LINE.test(property))]
}

function judgeCondition(text: string, thresholds: ReadonlySet<number>): string[] {
  if (!text.startsWith('@container')) return judgeNumbers(text.replace(NOT_A_VALUE, ' '), false)
  return [...text.matchAll(NUMBER)].filter(([, amount, unit]) => unit !== 'em' || !thresholds.has(Number(amount))).map(([number]) => `the threshold ${number}, which the layout pillar does not have`)
}

function judgeNumbers(words: string, isDesign: boolean): string[] {
  return [...words.replace(TWICE_OR_HALF, ' ').matchAll(NUMBER)].flatMap(([number, digits, unit = '']) => {
    const amount = Number(digits)
    if (TIMES.has(unit)) return amount === 0 ? [] : [`the time ${number}`]
    if (unit === '') return Number.isInteger(amount) && !(isDesign && amount > 1) ? [] : [`the number ${number}`]
    if (unit === '%') return PERCENTS.has(amount) ? [] : [`the share ${number}`]
    if (unit === 'deg') return amount % RIGHT_ANGLE === 0 ? [] : [`the angle ${number}`]
    return amount === 0 || (amount === 1 && OWN_MEASURES.has(unit)) ? [] : [`the length ${number}`]
  })
}
