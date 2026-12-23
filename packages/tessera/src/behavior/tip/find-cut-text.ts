export type CutText = { readonly element: HTMLElement; readonly text: string }

export const CUT_PLACES: readonly string[] = [
  ...["[data-slot='label']", "[data-slot='description']", "[data-slot='input']", "[data-slot='end']"],
  ...["[data-part='shown']", "[data-part='words']", "[data-part='main']", "[data-block='text']"],
]

const NOISE = 0.01
const WHOLE_PIXEL = 1
const PLACE = CUT_PLACES.join(', ')
const TAGS = ['a[href]', 'button', 'label', 'summary']
const ROLES = [
  ...['button', 'link', 'option', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'tab', 'radio', 'checkbox', 'switch'],
  ...['treeitem', 'cell', 'gridcell', 'columnheader', 'rowheader'],
]
const CONTROL = [...TAGS, ...ROLES.map((role) => `[role='${role}']`)].join(', ')

export function findCutText(target: EventTarget | null): CutText | undefined {
  if (!(target instanceof Element)) return undefined
  const element = findAround(target) ?? findInControl(target)
  return element instanceof HTMLElement ? { element, text: readText(element) } : undefined
}

function findAround(target: Element): Element | null {
  let place = target.closest(PLACE)
  while (place && !isCut(place)) place = place.parentElement?.closest(PLACE) ?? null
  return place
}

function findInControl(target: Element): Element | undefined {
  const control = target.closest(CONTROL)
  return [...(control?.querySelectorAll(PLACE) ?? [])].find((place) => place.closest(CONTROL) === control && isCut(place))
}

function isCut(element: Element): boolean {
  const style = getComputedStyle(element)
  if (element instanceof HTMLInputElement) return isFieldCut(element, style)
  if (style.webkitLineClamp !== 'none') return element.scrollHeight - element.clientHeight > WHOLE_PIXEL
  return style.textOverflow === 'ellipsis' && style.overflowX !== 'visible' && measureContent(element) - measureRoom(element, style) > NOISE
}

function isFieldCut(input: HTMLInputElement, style: CSSStyleDeclaration): boolean {
  if (input.ownerDocument.activeElement === input) return false
  if (input.value === '') return measureHint(input, style) - measureRoom(input, style) > WHOLE_PIXEL
  return input.type !== 'password' && input.scrollWidth - input.clientWidth > WHOLE_PIXEL
}

function measureHint({ ownerDocument, placeholder }: HTMLInputElement, style: CSSStyleDeclaration): number {
  const pen = ownerDocument.createElement('canvas').getContext('2d')
  if (!pen) return 0
  pen.font = [style.fontStyle, style.fontWeight, style.fontSize, style.fontFamily].join(' ')
  return pen.measureText(placeholder).width + (Number.parseFloat(style.letterSpacing) || 0) * placeholder.length
}

function measureContent(element: Element): number {
  const content = element.ownerDocument.createRange()
  content.selectNodeContents(element)
  return content.getBoundingClientRect().width
}

function measureRoom(element: Element, { paddingLeft, paddingRight, borderLeftWidth, borderRightWidth }: CSSStyleDeclaration): number {
  const edges = [paddingLeft, paddingRight, borderLeftWidth, borderRightWidth].map((edge) => Number.parseFloat(edge))
  return edges.reduce((room, edge) => room - edge, element.getBoundingClientRect().width)
}

function readText(element: HTMLElement): string {
  if (!(element instanceof HTMLInputElement)) return element.innerText.trim()
  return element.value === '' ? element.placeholder : element.value
}
