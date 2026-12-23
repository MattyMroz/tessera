import { readSpecification, readTables } from '../specification'

export type State = keyof typeof COLUMNS

export type Paint = { readonly layers: readonly string[] } | { readonly towards: string }

export type Kind = { readonly look: string; readonly tone: string; readonly letters: 'ink' | 'white' | 'dark' }

type Row = { readonly name: string; readonly states: Readonly<Record<State, string>> }

const RULE = 'S1'
const NAME = 'Co'
const COLUMNS = { rest: 'Spoczynek', hover: 'Pod kursorem', press: 'Wciśnięty', chosen: 'Wybrany albo włączony' } as const
const STATES = ['rest', 'hover', 'press', 'chosen'] as const
const STEP = /^krok (\d)(?:, kryjący)?$/
const RAISED = /^`raised`(?: i krok (\d))?$/
const FIELD_STAYS = ', pole bez zmian'
const FULL = { solidOnInk: 'pełny tusz', solidWithWhite: 'z białym napisem', solidWithDark: 'z ciemnym napisem' } as const
const ROW_OF_LOOK: Readonly<Record<string, string>> = { ghost: '`ghost`', soft: '`soft`', raised: '`raised`', field: 'pole', tile: 'kafelek w szarym torze', row: 'wiersz', mark: 'pusty znak', switch: 'tor wyłączonego Switcha' }
const SHARES: Readonly<Record<State, string>> = { rest: '0%', hover: 'var(--ts-state-full-hover)', press: 'var(--ts-state-full-press)', chosen: '0%' }

const PAINTS: Readonly<Record<string, (state: State) => Paint>> = {
  nic: () => ({ layers: [] }),
  tusz: () => ({ layers: ['var(--ts-color-ink)'] }),
  akcent: () => ({ layers: ['var(--ts-color-accent)'] }),
  'poziom `tile`': () => ({ layers: ['var(--ts-depth-tile)'] }),
  'domieszka `on-ink`': (state) => ({ layers: [`color-mix(in srgb, var(--ts-color-on-ink) ${SHARES[state]}, var(--ts-color-ink))`] }),
  'domieszka tuszu': () => ({ towards: 'var(--ts-color-ink)' }),
  'domieszka czerni': () => ({ towards: 'black' }),
  'domieszka bieli': () => ({ towards: 'white' }),
}

export function readStateRows(): Row[] {
  const table = readTables(readSpecification()).find(({ rule, columns }) => rule === RULE && columns[0] === NAME)
  if (!table) throw new Error(`The specification has no table of states under ${RULE}`)
  return table.rows.map(({ cells }) => {
    const read = (state: State): string => cells[table.columns.indexOf(COLUMNS[state])] ?? ''
    return { name: cells[0] ?? '', states: { rest: read('rest'), hover: read('hover'), press: read('press'), chosen: read('chosen') } }
  })
}

export function rowOf(rows: readonly Row[], { look, letters }: Kind): Row {
  const full = letters === 'ink' ? FULL.solidOnInk : letters === 'white' ? FULL.solidWithWhite : FULL.solidWithDark
  const words = look === 'solid' ? full : (ROW_OF_LOOK[look] ?? look)
  const row = rows.find(({ name }) => name.includes(words))
  if (!row) throw new Error(`The table of ${RULE} has no row for the look "${look}"`)
  return row
}

export function paintOf(row: Row, state: State, { look, tone }: Pick<Kind, 'look' | 'tone'>): Paint | undefined {
  const written = row.states[state]
  if (written === '') return undefined
  if (written.endsWith(FIELD_STAYS) && look === 'field') return paintOf(row, 'hover', { look, tone })
  const text = written.replace(FIELD_STAYS, '')
  const color = tone === 'danger' ? 'danger-' : ''
  const step = STEP.exec(text)?.[1]
  if (step !== undefined) return { layers: [`var(--ts-state-${color}${step})`] }
  const raised = RAISED.exec(text)
  if (raised) return { layers: [...(raised[1] === undefined ? [] : [`var(--ts-state-${color}${raised[1]})`]), 'var(--ts-depth-raised)'] }
  const paint = PAINTS[text]
  if (!paint) throw new Error(`The table of ${RULE} says "${written}" about ${row.name}, which this test cannot read`)
  return paint(state)
}

export function paintsOfRow(row: Row): (Paint | undefined)[] {
  return STATES.map((state) => paintOf(row, state, { look: '', tone: '' }))
}
