import type { Page } from '@playwright/test'
import { compareLengths, round, type Finding } from './findings'

type Surface = {
  readonly name: string
  readonly isStretched: boolean
  readonly pad: number
  readonly left: number
  readonly right: number
  readonly top: number
  readonly bottom: number
}

type Message = {
  readonly name: string
  readonly line: number | undefined
  readonly starts: readonly number[]
  readonly actions: readonly { readonly name: string; readonly beside: string; readonly away: number }[]
  readonly rooms: readonly { readonly slot: string; readonly given: number; readonly wanted: number }[]
}

const LETTER_STEP = 1

export async function readSurfaces(page: Page): Promise<Surface[]> {
  return page.locator("[data-block='surface']:not([data-inset='none'])").evaluateAll(measureSurfaces)
}

export async function readMessages(page: Page): Promise<Message[]> {
  return page.locator("[data-block='message']:not([data-align='center'])").evaluateAll(measureMessages)
}

export function judgeSurface({ name, isStretched, pad, left, right, top, bottom }: Surface, where: string): Finding[] {
  return [
    ...compareLengths(`the line of the content does not stand --ts-fit-pad from the left edge of ${name}`, left, pad, where),
    ...compareLengths(`the line of the content does not stand --ts-fit-pad from the right edge of ${name}`, right, pad, where),
    ...judgeLetters(`the first thing of ${name} does not stand --ts-fit-pad under its top edge`, top, pad, where),
    ...judgeLetters(`the last thing of ${name} does not stand --ts-fit-pad over its bottom edge`, isStretched ? Math.min(bottom, pad) : bottom, pad, where),
  ]
}

export function judgeMessage({ name, line, starts, actions, rooms }: Message, where: string): Finding[] {
  const wanted = line ?? starts[0] ?? 0
  return [
    ...starts.flatMap((start) => compareLengths(`the title and the description of ${name} do not start on one line`, start, wanted, where)),
    ...actions.flatMap(({ name: action, beside, away }) => judgeLetters(`the middle of ${action} is not the middle of ${beside} of ${name}`, away, 0, where)),
    ...rooms.flatMap(({ slot, given, wanted: room }) => compareLengths(`the ${slot} of ${name} do not stand --ts-fit-near after the thing before them`, given, room, where)),
  ]
}

function judgeLetters(what: string, given: number, wanted: number, where: string): Finding[] {
  return Math.abs(given - wanted) <= LETTER_STEP ? [] : [{ what, where: `${round(given)}px instead of ${round(wanted)}px ${where}` }]
}

function measureSurfaces(surfaces: readonly Element[]): Surface[] {
  const readPad = (surface: Element): number => {
    const probe = surface.appendChild(document.createElement('i'))
    probe.style.cssText = `position: absolute; inline-size: var(--ts-fit-${surface.getAttribute('data-inset') === 'inset' ? 'inset' : 'pad'})`
    const { width } = probe.getBoundingClientRect()
    probe.remove()
    return width
  }
  const edgesOf = (thing: Element, isLast: boolean): { readonly top: number; readonly bottom: number } => {
    const texts = [...thing.querySelectorAll("[data-block='text']")].filter((text) => !text.parentElement?.closest("[data-block='text'], [data-block='box']"))
    const text = thing.matches("[data-block='text']") ? thing : thing.matches("[data-block='message']") && !(isLast && thing.querySelector("[data-slot='actions']")) ? texts.at(isLast ? -1 : 0) : undefined
    if (!text) return thing.getBoundingClientRect()
    const isTyped = text.querySelector(":scope > [data-slot='input']") !== null
    const line = text.getBoundingClientRect()
    const letter = document.createElement('i')
    letter.style.cssText = `display: inline-block; block-size: 1cap; position: ${isTyped ? 'absolute' : 'static'}`
    text.insertBefore(letter, isLast ? null : text.firstChild)
    const { top, bottom, height } = letter.getBoundingClientRect()
    letter.remove()
    if (!isTyped) return { top, bottom }
    const middle = (line.top + line.bottom) / 2
    return { top: middle - height / 2, bottom: middle + height / 2 }
  }
  return surfaces.flatMap((surface) => {
    const column = surface.querySelector(":scope > [data-place] > [data-block='group']")
    const [first, last] = [column?.firstElementChild, column?.lastElementChild]
    if (!column || !first || !last || first.querySelector(":scope [data-part='rows']")) return []
    const [around, line] = [surface.getBoundingClientRect(), column.getBoundingClientRect()]
    const example = surface.closest('[data-demo]') ?? document.querySelector('[data-demo]')
    const name = `the surface "${surface.textContent?.trim().slice(0, 30)}" in ${example?.getAttribute('data-demo')}`
    const [top, bottom] = [edgesOf(first, false).top - around.top, around.bottom - edgesOf(last, true).bottom]
    const isStretched = line.bottom - last.getBoundingClientRect().bottom - Number.parseFloat(getComputedStyle(last).marginBlockEnd) > 1
    return [{ name, isStretched, pad: readPad(surface), left: line.left - around.left, right: around.right - line.right, top, bottom }]
  })
}

function measureMessages(messages: readonly Element[]): Message[] {
  const startOf = (text: Element): number => {
    const words = document.createRange()
    words.selectNodeContents(text.querySelector("[data-slot='input']") ?? text)
    const { left, width } = words.getBoundingClientRect()
    return width > 0 ? left : (text.querySelector("[data-slot='input']") ?? text).getBoundingClientRect().left
  }
  const readNear = (message: Element): number => {
    const probe = message.appendChild(document.createElement('i'))
    probe.style.cssText = 'position: absolute; inline-size: var(--ts-fit-near)'
    const { width } = probe.getBoundingClientRect()
    probe.remove()
    return width
  }
  return messages.map((message) => {
    const isLine = message.matches("[data-flow='row']")
    const inLine = isLine ? [...message.querySelectorAll(":scope > [data-part='body'] > :is([data-slot='actions'], [data-slot='close'])")] : []
    const [title, description] = ['title', 'description'].map((slot) => message.querySelector(`[data-slot='${slot}'] [data-block='text']`))
    const letter = document.createElement('i')
    letter.style.cssText = 'display: inline-block; block-size: 1cap'
    title?.prepend(letter)
    const { top, bottom } = (isLine ? message : letter).getBoundingClientRect()
    letter.remove()
    const actions = title ? [...message.querySelectorAll(":scope > [data-part='body'] > [data-slot='close'] > [data-block='box']")] : []
    return {
      name: `the message "${message.textContent?.trim().slice(0, 30)}" in ${(message.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')}`,
      line: message.querySelector(":scope > [data-slot='icon']") ? undefined : message.getBoundingClientRect().left,
      starts: [title, description].flatMap((text) => (text ? [startOf(text)] : [])),
      actions: actions.map((box) => {
        const { top: above, bottom: below } = box.getBoundingClientRect()
        return { name: `the action "${box.getAttribute('aria-label') ?? box.textContent}"`, beside: isLine ? 'the line' : 'the letters of the title', away: (above + below) / 2 - (top + bottom) / 2 }
      }),
      rooms: inLine.map((slot) => ({
        slot: slot.getAttribute('data-slot') ?? '',
        given: slot.getBoundingClientRect().left - (slot.previousElementSibling ?? message).getBoundingClientRect().right,
        wanted: readNear(message),
      })),
    }
  })
}
