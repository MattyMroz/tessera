import type { Page } from '@playwright/test'
import { round, type Finding } from './findings'
import type { Motion } from './motion-recorder'

const TIMES = ['press', 'out', 'move', 'lead', 'trail', 'linger', 'busy-turn'] as const

type Time = (typeof TIMES)[number]

export type Pace = { readonly times: Readonly<Record<Time, number>>; readonly spring: string; readonly fade: string }

type Rule = { readonly times: readonly Time[]; readonly curve: 'spring' | 'fade' }

const RULES: Readonly<Record<string, Rule>> = {
  translate: { times: ['move', 'lead', 'trail'], curve: 'spring' },
  scale: { times: ['press', 'move'], curve: 'spring' },
  rotate: { times: ['move'], curve: 'spring' },
  clipPath: { times: ['move'], curve: 'spring' },
  opacity: { times: ['move', 'out', 'linger'], curve: 'fade' },
  backgroundColor: { times: ['out'], curve: 'fade' },
  color: { times: ['out'], curve: 'fade' },
  filter: { times: ['move', 'out'], curve: 'fade' },
}
const LEFT_WHEN_OFF: readonly Time[] = ['out']
const SAMPLED = 'sampled'
const CLOSE = 0.5
const MINE = ':root { --ts-motion-press: 70ms !important; --_ts-motion-move: 500ms !important; --ts-motion-out: 170ms !important; --ts-motion-linger: 900ms !important; --ts-motion-busy-turn: 1300ms !important }'

export async function setOwnTimes(page: Page): Promise<void> {
  await page.addStyleTag({ content: MINE })
}

export async function readPace(page: Page): Promise<Pace> {
  return page.evaluate((names) => {
    const probe = document.body.appendChild(document.createElement('i'))
    const read = (property: 'transition-duration' | 'transition-timing-function', name: string): string => {
      probe.style.setProperty(property, `var(--ts-motion-${name})`)
      return getComputedStyle(probe).getPropertyValue(property)
    }
    const timeOf = (name: string): number => Number.parseFloat(read('transition-duration', name)) * 1000
    const [press, out, move, lead, trail, linger, turn] = names.map(timeOf)
    const times = { press: press ?? 0, out: out ?? 0, move: move ?? 0, lead: lead ?? 0, trail: trail ?? 0, linger: linger ?? 0, 'busy-turn': turn ?? 0 }
    const pace = { times, spring: read('transition-timing-function', 'spring'), fade: read('transition-timing-function', 'fade') }
    probe.remove()
    return pace
  }, TIMES)
}

export function judgeMotion(motion: Motion, pace: Pace): Finding[] {
  const { who, properties, duration, delay, curve, isEndless } = motion
  const say = (what: string, where: string): Finding => ({ what: `${who} ${what}`, where })
  if (isEndless) return isOneOf(duration, ['busy-turn'], pace) ? [] : [say('turns in a time that is not --ts-motion-busy-turn', `${duration} ms`)]
  const unknown = properties.filter((name) => !RULES[name])
  if (unknown.length > 0) return [say(`moves its ${unknown.join(' and its ')}`, `${duration} ms`)]
  const rules = properties.flatMap((name) => RULES[name] ?? [])
  const wrong = duration === 0 ? undefined : properties.find((name) => !isOneOf(duration, RULES[name]?.times ?? [], pace))
  const curves = rules.map((rule) => pace[rule.curve])
  return [
    ...(wrong === undefined ? [] : [say(`moves its ${wrong} in a time of its own`, `${round(duration)} ms`)]),
    ...(delay === 0 || isOneOf(delay, TIMES, pace) ? [] : [say('waits for a time of its own', `${round(delay)} ms`)]),
    ...(duration === 0 || curve === SAMPLED || curves.includes(curve) ? [] : [say(`moves its ${properties.join(' and its ')} on a curve of its own`, curve)]),
  ]
}

export function judgeMotionWhenOff({ who, properties, duration, isEndless }: Motion, pace: Pace): Finding[] {
  if (isEndless || duration === 0 || isOneOf(duration, LEFT_WHEN_OFF, pace)) return []
  return [{ what: `${who} still moves its ${properties.join(' and its ')}`, where: `${round(duration)} ms with motion off` }]
}

function isOneOf(duration: number, names: readonly Time[], { times }: Pace): boolean {
  return names.some((name) => Math.abs(times[name] - duration) <= CLOSE)
}
