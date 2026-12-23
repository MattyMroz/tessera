import type { Locator, Page } from '@playwright/test'
import { lightnessOf } from './contrast'
import { TARGETS } from './hit-targets'
import { readColors } from './state-sight'
import type { Kind } from './state-table'

export type Thing = Kind & {
  readonly name: string
  readonly key: string
  readonly frame: string
  readonly box: Locator
  readonly handle: Locator
  readonly isStill: boolean
  readonly isChosen: boolean
  readonly isOpen: boolean
  readonly isBusy: boolean
  readonly isDisabled: boolean
  readonly isBending: boolean
  readonly isQuiet: boolean
  readonly hasEnd: boolean
}

type Found = Omit<Thing, 'box' | 'handle' | 'letters' | 'key'> & {
  readonly isColored: boolean
  readonly isCovered: boolean
  readonly hasWords: boolean
}

const BOXES = "[data-block='box'], [data-block='row'], [data-block='mark'][data-frame]"
const QUIET = "[data-block='track'][data-look='well'] *, [data-height='inner'] > [data-block='cell'] > [data-slot='cellsEnd'] > [data-look='ghost']"
const WORDS = 'xpath=ancestor::label'
const ON_ACCENT = 'var(--ts-color-on-accent)'

export async function listThings(page: Page): Promise<Thing[]> {
  const boxes = await page.locator(BOXES).all()
  const things = await Promise.all(boxes.map(readThing))
  const kinds = new Map(things.flatMap((thing) => (thing ? [[thing.key, thing] as const] : [])).toReversed())
  return [...kinds.values()].toReversed()
}

export async function readThing(box: Locator): Promise<Thing | undefined> {
  const found = await box.evaluateAll(describeThing, { targets: TARGETS, quiet: QUIET })
  if (!found || found.isCovered) return undefined
  const { isColored, hasWords, ...thing } = found
  const [onAccent] = isColored ? await readColors(box, [ON_ACCENT]) : []
  const letters = !onAccent ? 'ink' : lightnessOf(onAccent) > 0.5 ? 'white' : 'dark'
  return { ...thing, box, letters, handle: hasWords ? box.locator(WORDS) : box, key: JSON.stringify({ ...thing, letters, hasWords, name: '' }) }
}

function describeThing([box]: readonly Element[], { targets, quiet }: Readonly<Record<'targets' | 'quiet', string>>): Found | undefined {
  if (!box) return undefined
  const isOn = (state: string): boolean => box.getAttribute(`aria-${state}`) === 'true'
  const accent = box.closest('[data-accent]')?.getAttribute('data-accent') ?? 'ink'
  const frame = box.getAttribute('data-frame') ?? ''
  const isMark = frame !== ''
  const isRow = box.getAttribute('data-block') === 'row'
  const isTicked = isRow && box.querySelector("[data-slot='icon'] [data-look='check']") !== null
  const isChosen = !isTicked && (['pressed', 'checked', 'selected'].some(isOn) || box.matches("[aria-checked='mixed'], [aria-current]:not([aria-current='false']), [data-chosen]"))
  const lookOfBox = isRow ? 'row' : box.closest("[data-block='track'][data-look='well']") ? 'tile' : (box.getAttribute('data-look') ?? '')
  const lookOfMark = isChosen ? 'solid' : frame === 'capsule' ? 'switch' : 'mark'
  const look = isMark ? lookOfMark : lookOfBox
  const label = isMark ? box.closest('label') : null
  const words = box.getAttribute('aria-label') ?? box.querySelector('input')?.getAttribute('aria-label') ?? (label ?? box).textContent?.trim().slice(0, 30)
  const example = (box.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
  const { left, top, width, height } = box.getBoundingClientRect()
  const isBusy = isOn('busy')
  const answers = isMark || box.matches(targets) || box.querySelector("[data-slot='input']") !== null
  return {
    name: `${look === 'solid' ? `${accent} ` : ''}${[look, frame].filter(Boolean).join(' ')} "${words}" in ${example}`,
    frame,
    look,
    tone: box.getAttribute('data-tone') ?? '',
    isStill: look === 'bare' || !answers,
    isChosen: isChosen && !isMark,
    isOpen: box.hasAttribute('aria-haspopup') && isOn('expanded'),
    isBusy,
    isDisabled: box.matches(":disabled, [aria-disabled='true'], [data-disabled]") && !isBusy,
    isBending: box.hasAttribute('data-press') && !isRow && frame !== 'capsule' && box.getAttribute('role') !== 'combobox' && !box.closest("[data-block='track']"),
    isQuiet: box.matches(quiet),
    hasEnd: box.querySelector("[data-slot='end']") !== null,
    isColored: look === 'solid' && accent !== 'ink',
    isCovered: !box.contains(document.elementFromPoint(left + width / 2, top + height / 2)),
    hasWords: label !== null,
  }
}
