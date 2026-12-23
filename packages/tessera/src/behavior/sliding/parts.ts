export function findPart(pill: HTMLElement, name: string): HTMLElement {
  const part = pill.querySelector<HTMLElement>(`[data-part='${name}']`)
  if (!part) throw new Error(`The pill has no part ${name}`)
  return part
}
