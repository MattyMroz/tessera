export function findPopups(example: Element): readonly Element[] {
  const popups = [...example.querySelectorAll('[aria-controls]')].flatMap((trigger) => {
    const popup = findRoot(example.ownerDocument.getElementById(trigger.getAttribute('aria-controls') ?? ''))
    return popup && !popup.contains(example) ? [popup] : []
  })
  return [...new Set(popups)]
}

function findRoot(element: Element | null): Element | null {
  const parent = element?.parentElement
  return parent && parent !== element.ownerDocument.body ? findRoot(parent) : element
}
