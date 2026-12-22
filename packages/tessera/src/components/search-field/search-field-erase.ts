const DELETE = 'delete'

function writeEmpty(input: HTMLInputElement): void {
  const value = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')
  value?.set?.call(input, '')
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

export function eraseText(input: HTMLInputElement): void {
  input.focus({ preventScroll: true })
  if (input.value === '') return
  input.select()
  const undoable = input.ownerDocument.execCommand(DELETE)
  if (!undoable || input.value !== '') writeEmpty(input)
}
