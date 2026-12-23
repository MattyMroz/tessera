import { createPageList } from './page-watch'

export const URGENCIES = ['polite', 'assertive'] as const

export type Urgency = (typeof URGENCIES)[number]

type Voice = { readonly regions: Readonly<Record<Urgency, HTMLElement>>; readonly stay: () => number }

const voices = createPageList<Voice>()

export function giveVoice(place: HTMLElement, stay: () => number): () => void {
  const page = place.ownerDocument
  const regions = { polite: createRegion(page, 'polite'), assertive: createRegion(page, 'assertive') }
  const forget = voices.add(page, { regions, stay })
  place.append(regions.polite, regions.assertive)
  return () => {
    forget()
    for (const urgency of URGENCIES) regions[urgency].remove()
  }
}

export function announce(text: string, urgency: Urgency = 'polite', page: Document = document): void {
  const voice = voices.list(page).at(-1)
  if (!voice) throw new Error(`Nobody can say "${text}": Tessera has to stand around the app`)
  const sentence = Object.assign(page.createElement('p'), { textContent: text })
  voice.regions[urgency].append(sentence)
  setTimeout(() => sentence.remove(), voice.stay())
}

function createRegion(page: Document, urgency: Urgency): HTMLElement {
  const region = page.createElement('div')
  region.setAttribute('aria-live', urgency)
  region.setAttribute('aria-relevant', 'additions')
  return region
}
