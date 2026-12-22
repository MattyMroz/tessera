'use client'

import { Heading } from '@mattymroz/tessera/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import { Text } from '@mattymroz/tessera/text'
import { liveliness, oklchOfLinear, type Linear } from '@mattymroz/tessera/theme/color-math'
import {
  COLOR_EXCEPTIONS,
  COLOR_PAIRS,
  isBrown,
  isNeutral,
  LEAST,
  LEAST_READING,
  LIMITS,
  PLANES,
  READING_EXCEPTIONS,
  within,
  type ColorException,
  type Lowest,
  type PairKind,
} from '@mattymroz/tessera/theme/color-spec'
import { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import { differencesIn, lowestReadingIn, paintsIn, shownPoints, shownRatio, shownReading, useBothModes } from './color-measure'

// ── Questions ─────────────────────────────────────────────────────────────────

type Answer = { readonly shown: string; readonly good: boolean }

type Question = { readonly question: string; readonly text: string; readonly needs: string; readonly answer: (host: HTMLElement) => Answer }

const STATUSES = ['success', 'warning', 'danger', 'info']
const CODE = ['code-word', 'code-name', 'code-string', 'code-number']
const GRAY_ACCENTS = ['contrast', 'slate', 'zinc']
const LARGE_PLANES = [PLANES.page, PLANES.stage, PLANES.island, PLANES.card, PLANES.window]
const NOTHING: Linear = [0, 0, 0]

const role = (name: string): string => `var(--ts-color-${name})`
const paintsOf = (host: HTMLElement, layers: readonly string[]): readonly Linear[] => paintsIn(host, layers.map((layer) => [layer]))
const paintOf = (host: HTMLElement, layer: string): Linear => paintsOf(host, [layer])[0] ?? NOTHING
const lightnessOf = (paint: Linear): number => oklchOfLinear(paint)[0]
const chromaOf = (paint: Linear): number => oklchOfLinear(paint)[1]
const percent = (share: number): string => `${(share * 100).toFixed(1)}%`
const inTheLight = (host: HTMLElement): boolean => host.getAttribute('data-mode') === 'light'

function lowestOf(names: readonly string[], kind: PairKind, show: (value: number) => string) {
  const pairs = COLOR_PAIRS.filter(({ name }) => names.includes(name))
  return (host: HTMLElement): Answer => {
    const lowest = Math.min(...Array.from(differencesIn(host, pairs).values(), ({ value }) => value))
    return { shown: show(lowest), good: lowest >= LEAST[kind] }
  }
}

function readable(names: readonly string[]) {
  const pairs = COLOR_PAIRS.filter(({ name }) => names.includes(name))
  return (host: HTMLElement): Answer => {
    const lowest = Math.min(...Array.from(differencesIn(host, pairs).values(), ({ value }) => value))
    const reading = lowestReadingIn(host, pairs)
    return { shown: `${shownRatio(lowest)}, ${shownReading(reading)}`, good: lowest >= LEAST.text && reading >= LEAST_READING.seen }
  }
}

const TO_READ = `${LEAST.text}:1, ${shownReading(LEAST_READING.seen)}`

function colored(host: HTMLElement): readonly string[] {
  const accent = host.getAttribute('data-accent') ?? ''
  return [...STATUSES, ...(GRAY_ACCENTS.includes(accent) ? [] : ['tint'])].map(role)
}

const QUESTIONS: readonly Question[] = [
  {
    question: 'Can you read it?',
    text: 'Words and descriptions, on the hardest plane.',
    needs: TO_READ,
    answer: readable(['Text', 'Description', 'Comment in code', 'Tooltip', 'Label of a pressed button', 'Label and counter of a chosen row']),
  },
  { question: 'Can you read it on the accent?', text: 'The label of the main button, also while it is pressed.', needs: TO_READ, answer: readable(['Label of a solid accent button']) },
  {
    question: 'Do you see that it is there?',
    text: 'The edge of an empty checkbox, the accent, the keyboard ring.',
    needs: `${LEAST.mark}:1`,
    answer: lowestOf(['Edge of an empty checkbox', 'Accent fill: button, checked box, bar', 'Keyboard ring'], 'mark', shownRatio),
  },
  {
    question: 'Does it answer the pointer?',
    text: 'The step to hover and the step to press, in points of lightness.',
    needs: shownPoints(LEAST.step),
    answer: lowestOf(['Hover of a quiet button', 'Hover of a soft button', 'Press of a button', 'Hover of a menu row'], 'step', shownPoints),
  },
  {
    question: 'Does it burn the eyes?',
    text: 'The strength of the strongest status color.',
    needs: `at most ${LIMITS.statusChroma.most.toFixed(2)}`,
    answer: (host) => {
      const strongest = Math.max(...paintsOf(host, STATUSES.map(role)).map(chromaOf))
      return { shown: strongest.toFixed(2), good: within('statusChroma', strongest) }
    },
  },
  {
    question: 'Is it too white?',
    text: 'The page in the light mode, the text in the dark mode.',
    needs: `at most ${percent(LIMITS.lightPage.most)} and ${percent(LIMITS.darkText.most)}`,
    answer: (host) => {
      const light = inTheLight(host)
      const lightness = lightnessOf(paintOf(host, light ? PLANES.page : role('label')))
      return { shown: percent(lightness), good: within(light ? 'lightPage' : 'darkText', lightness) }
    },
  },
  {
    question: 'Is it too gray?',
    text: 'The grayest large plane in the light mode, the page in the dark mode.',
    needs: `at least ${percent(LIMITS.lightPlane.least)} and ${percent(LIMITS.darkPage.least)}`,
    answer: (host) => {
      const light = inTheLight(host)
      const lightness = Math.min(...paintsOf(host, light ? LARGE_PLANES : [PLANES.page]).map(lightnessOf))
      return { shown: percent(lightness), good: within(light ? 'lightPlane' : 'darkPage', lightness) }
    },
  },
  {
    question: 'Is it faded?',
    text: 'The weakest status or accent, next to the strongest color this screen can show in its place.',
    needs: percent(LIMITS.liveliness.least),
    answer: (host) => {
      const weakest = Math.min(...paintsOf(host, colored(host)).map(liveliness))
      return { shown: percent(weakest), good: within('liveliness', weakest) }
    },
  },
  {
    question: 'Is it yellow or brown?',
    text: 'Planes with a warm tinge, and dark oranges among the accent, the statuses and the code.',
    needs: 'none',
    answer: (host) => {
      const warm = paintsOf(host, Object.values(PLANES)).filter((paint) => !isNeutral(paint)).length
      const brown = [...colored(host), ...CODE.map(role)].filter((layer) => isBrown(paintOf(host, layer)))
      const found = [...(warm > 0 ? [`${warm} planes`] : []), ...brown.map((layer) => (layer === role('code-number') ? 'numbers in code' : 'a color'))]
      return { shown: found.length === 0 ? 'none' : found.join(', '), good: found.length === 0 }
    },
  },
]

function readAnswers(host: HTMLElement): readonly Answer[] {
  return QUESTIONS.map(({ answer }) => answer(host))
}

// ── Answers ───────────────────────────────────────────────────────────────────

function AnswerCell({ answer }: { readonly answer: Answer | undefined }) {
  return (
    <TableCell>
      <span className="flex flex-col">
        <span className="whitespace-nowrap">{answer?.shown ?? '…'}</span>
        <Text variant="description">{answer === undefined ? '…' : answer.good ? 'enough' : 'below, see why'}</Text>
      </span>
    </TableCell>
  )
}

function Answers() {
  const [probes, readings] = useBothModes(readAnswers, { pace: 'calm' })
  return (
    <>
      {probes}
      <Table aria-label="Nine questions to the colors">
        <TableHead>
          <TableRow>
            <TableHeader>Question</TableHeader>
            <TableHeader>Light</TableHeader>
            <TableHeader>Dark</TableHeader>
            <TableHeader>Needs</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {QUESTIONS.map(({ question, text, needs }, index) => (
            <TableRow key={question}>
              <TableCell>
                <span className="flex flex-col">
                  <Text variant="label">{question}</Text>
                  <Text variant="description">{text}</Text>
                </span>
              </TableCell>
              <AnswerCell answer={readings?.light[index]} />
              <AnswerCell answer={readings?.dark[index]} />
              <TableCell>{needs}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}

// ── Below the line ────────────────────────────────────────────────────────────

const AS_POINTS: ReadonlySet<PairKind> = new Set(['step', 'plane'])

function lowestIn(lowest: Lowest | undefined): number {
  if (lowest === undefined) return Infinity
  return typeof lowest === 'number' ? lowest : Math.min(...Object.values(lowest))
}

type Miss = { readonly name: string; readonly shown: string; readonly because: string; readonly open: boolean }

function missesIn(exceptions: Readonly<Record<string, ColorException>>, show: (name: string, lowest: number) => string): readonly Miss[] {
  return Object.entries(exceptions).map(([name, { because, open = false, light, dark }]) => ({ name, because, open, shown: show(name, Math.min(lowestIn(light), lowestIn(dark))) }))
}

function shownMiss(name: string, lowest: number): string {
  const kind = COLOR_PAIRS.find((pair) => pair.name === name)?.kind ?? 'text'
  return AS_POINTS.has(kind) ? shownPoints(lowest) : shownRatio(lowest)
}

const MISSES = [...missesIn(COLOR_EXCEPTIONS, shownMiss), ...missesIn(READING_EXCEPTIONS, (_, lowest) => shownReading(lowest))]

function Reasons({ open }: { readonly open: boolean }) {
  const misses = MISSES.filter((miss) => miss.open === open)
  const reasons = [...new Set(misses.map(({ because }) => because))]
  return (
    <ul className="flex flex-col gap-6">
      {reasons.map((reason) => {
        const here = misses.filter(({ because }) => because === reason)
        const names = [...new Set(here.map(({ name }) => name))]
        return (
          <li key={reason} className="flex flex-col gap-2">
            <Text as="p">{reason}</Text>
            <dl className="flex flex-col gap-1">
              {names.map((name) => (
                <div key={name} className="flex justify-between gap-4">
                  <dt>
                    <Text variant="description">{name}</Text>
                  </dt>
                  <dd className="flex-none">
                    <Text variant="description">{here.filter((miss) => miss.name === name).map(({ shown }) => shown).join(', ')}</Text>
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        )
      })}
    </ul>
  )
}

// ── Lesson ────────────────────────────────────────────────────────────────────

const { accent, mode, neutral } = THEME_CONFIG.axes
const THEMES = (mode.length - 1) * (accent.length - 1) * neutral.length

export function ColorChecks() {
  return (
    <div className="flex flex-col gap-8">
      <Answers />
      <div className="flex max-w-[60ch] flex-col gap-3">
        <Text as="p">Words are measured with two formulas. WCAG, written as 4.5:1, is the one that audits and the law ask for. APCA, written as Lc, is newer and closer to the eye on a dark plane, where WCAG calls a gray clear that is hard to read.</Text>
        <Text as="p">{`A test asks the same of ${COLOR_PAIRS.length} pairs, what lies on what, in all ${THEMES} themes: both modes, twenty accents and four blacks. A color that slips below the line stops the change.`}</Text>
      </div>
      <div className="@container">
        <div className="grid gap-8 @2xl:grid-cols-2">
          <div className="flex flex-col gap-3">
            <Heading level={3}>Below the line on purpose</Heading>
            <Reasons open={false} />
          </div>
          <div className="flex flex-col gap-3">
            <Heading level={3}>Below the line and waiting</Heading>
            <Reasons open />
          </div>
        </div>
      </div>
    </div>
  )
}
