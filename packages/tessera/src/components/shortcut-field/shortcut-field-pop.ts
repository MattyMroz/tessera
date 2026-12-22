import { readMotion } from '../../sliding/motion'

const FROM_SMALL: Keyframe[] = [{ opacity: 0, scale: 'var(--ts-motion-appear-scale)' }, {}]

export function pop(element: HTMLElement | null): (() => void) | undefined {
  if (!element) return undefined
  const { choice, ease } = readMotion(element)
  if (choice <= 0) return undefined
  const appear = element.animate(FROM_SMALL, { duration: choice, easing: ease })
  return () => appear.cancel()
}
