export type TipTimes = { readonly wait: number; readonly warm: number; readonly stay: number }

export type Told = { readonly anchor: object; readonly label: string; readonly shortcut?: string | undefined }

export type TipClock<Tip extends Told> = {
  readonly shown: () => Tip | undefined
  readonly aim: (tip: Tip | undefined) => void
  readonly show: (tip: Tip | undefined) => void
}

export type TipClockRules<Tip extends Told> = {
  readonly readTimes: () => TipTimes
  readonly isHeld: () => boolean
  readonly onShow: (tip: Tip | undefined) => void
}

export function createTipClock<Tip extends Told>({ readTimes, isHeld, onShow }: TipClockRules<Tip>): TipClock<Tip> {
  let shown: Tip | undefined
  let goneAt = Number.NEGATIVE_INFINITY
  let timer: ReturnType<typeof setTimeout> | undefined

  const show = (tip: Tip | undefined): void => {
    clearTimeout(timer)
    if (isSameTip(tip, shown)) return
    if (!tip) goneAt = performance.now()
    shown = tip
    onShow(tip)
  }
  const leave = (): void => {
    if (isHeld()) timer = setTimeout(leave, readTimes().stay)
    else show(undefined)
  }

  return {
    shown: () => shown,
    show,
    aim(tip) {
      clearTimeout(timer)
      if (isSameTip(tip, shown)) return
      const { wait, warm, stay } = readTimes()
      if (!tip) timer = setTimeout(leave, stay)
      else if (shown || performance.now() - goneAt < warm) show(tip)
      else timer = setTimeout(() => show(tip), wait)
    },
  }
}

function isSameTip(one: Told | undefined, other: Told | undefined): boolean {
  return one?.anchor === other?.anchor && one?.label === other?.label && one?.shortcut === other?.shortcut
}
