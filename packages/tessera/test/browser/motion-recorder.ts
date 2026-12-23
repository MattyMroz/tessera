import type { Page } from '@playwright/test'

export type Motion = {
  readonly who: string
  readonly properties: readonly string[]
  readonly duration: number
  readonly delay: number
  readonly curve: string
  readonly isEndless: boolean
}

type WithRecord = Window & { readonly motions?: Motion[] }

export async function recordMotions(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const motions: Motion[] = []
    const NOT_MOVED = new Set(['offset', 'computedOffset', 'easing', 'composite'])
    const nameOf = (target: Element | null, pseudo: string | null): string => {
      const block = target?.closest('[data-block]')
      const part = target?.getAttribute('data-part') ?? target?.getAttribute('data-slot') ?? ''
      return [block?.getAttribute('data-block') ?? target?.localName, block?.getAttribute('data-look'), target === block ? '' : part, pseudo].filter(Boolean).join(' ')
    }
    const note = (run: Animation | undefined): void => {
      const { effect } = run ?? {}
      if (!run || !(effect instanceof KeyframeEffect) || run.timeline !== document.timeline) return
      const { duration, delay, easing, iterations } = effect.getTiming()
      const frames = effect.getKeyframes()
      const properties = [...new Set(frames.flatMap((frame) => Object.keys(frame)))].filter((name) => !NOT_MOVED.has(name))
      const curve = frames.length > 2 ? 'sampled' : frames.map((frame) => frame.easing).find((one) => one !== 'linear') ?? easing ?? 'linear'
      motions.push({ who: nameOf(effect.target, effect.pseudoElement), properties, duration: Number(duration), delay: delay ?? 0, curve, isEndless: iterations === Infinity })
    }
    const find = ({ target, pseudoElement }: AnimationEvent | TransitionEvent, isIt: (run: Animation) => boolean): Animation | undefined => {
      const runs = target instanceof Element ? target.getAnimations({ subtree: true }) : []
      return runs.find((run) => run.effect instanceof KeyframeEffect && run.effect.target === target && (run.effect.pseudoElement ?? '') === pseudoElement && isIt(run))
    }
    document.addEventListener('transitionrun', (event) => note(find(event, (run) => run instanceof CSSTransition && run.transitionProperty === event.propertyName)), true)
    document.addEventListener('animationstart', (event) => note(find(event, (run) => run instanceof CSSAnimation && run.animationName === event.animationName)), true)
    const own = Object.getOwnPropertyDescriptor(Element.prototype, 'animate') ?? {}
    Object.defineProperty(Element.prototype, 'animate', {
      ...own,
      value(this: Element, ...given: Parameters<Element['animate']>) {
        const animate: unknown = own.value
        const run: unknown = typeof animate === 'function' ? Reflect.apply(animate, this, given) : undefined
        if (run instanceof Animation) note(run)
        return run
      },
    })
    Object.assign(window, { motions })
  })
}

export async function takeMotions(page: Page): Promise<Motion[]> {
  return page.evaluate(() => {
    const { motions }: WithRecord = window
    return motions?.splice(0) ?? []
  })
}
