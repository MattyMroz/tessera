import { DISABLED } from '../things'

const PRESSABLE = '[data-press]'
const STILL = `${DISABLED}, [aria-busy='true']`

export function findPressable(event: Event): Element | undefined {
  const found = event.target instanceof Element ? event.target.closest(PRESSABLE) : null
  return found && !found.matches(STILL) ? found : undefined
}
