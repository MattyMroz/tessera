export type Edge = { readonly at: number; readonly velocity: number }

export type Spring = (elapsed: number) => Edge

const HALF_PERCENT_LEFT = 7.43

export function standAt(at: number): Edge {
  return { at, velocity: 0 }
}

export function springTo(from: Edge, target: number, time: number): Spring {
  if (time <= 0) return () => standAt(target)
  const speed = HALF_PERCENT_LEFT / time
  const away = from.at - target
  const push = from.velocity + speed * away
  const leftover = (away + push * time) * Math.exp(-HALF_PERCENT_LEFT)
  return (elapsed) => {
    if (elapsed >= time) return standAt(target)
    const fade = Math.exp(-speed * elapsed)
    const distance = away + push * elapsed
    const share = elapsed / time
    return {
      at: target + distance * fade - leftover * share * share,
      velocity: (push - speed * distance) * fade - (2 * leftover * share) / time,
    }
  }
}
