const VIEW = "[data-slot='viewport']"
const CHOSEN = '[aria-selected="true"]'

export function revealChosen(list: HTMLElement): void {
  const row = list.querySelector(CHOSEN)?.getBoundingClientRect()
  const view = list.closest(VIEW)
  if (!row || !view) return
  const port = view.getBoundingClientRect()
  if (row.top >= port.top && row.bottom <= port.bottom) return
  view.scrollTop += row.top - port.top - (port.height - row.height) / 2
}
