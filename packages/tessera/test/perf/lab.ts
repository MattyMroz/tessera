import type { Browser, CDPSession, Page } from '@playwright/test'
import { waitForStage } from '../browser/open'
import { announceCommits, COMMIT_MARK } from './react-commits'

export type Bench = { readonly browser: Browser; readonly origin: string }

export type Scene = { readonly only?: readonly string[]; readonly pieces: number | 'each' }

export type Lab = {
  readonly page: Page
  readonly cdp: CDPSession
  readonly commits: (action: () => Promise<unknown>) => Promise<readonly string[]>
  readonly answer: (action: () => Promise<unknown>) => Promise<number>
}

const ANSWER_MARK = 'tessera:answer'
const SHORTEST_ANSWER = 16
const SCREEN = { width: 1440, height: 900 }
const QUIET = 40

export async function withLab<Result>({ browser, origin }: Bench, { only, pieces }: Scene, measure: (lab: Lab) => Promise<Result>): Promise<Result> {
  const context = await browser.newContext({ viewport: SCREEN })
  try {
    const page = await context.newPage()
    const lab = await openLab(page, await context.newCDPSession(page))
    await page.goto(`${origin}?${new URLSearchParams({ demo: 'load', mode: 'light', pieces: String(pieces), ...(only && { only: only.join(',') }) })}`)
    await waitForStage(page)
    return await measure(lab)
  } finally {
    await context.close()
  }
}

export async function openLab(page: Page, cdp: CDPSession): Promise<Lab> {
  const heard: { readonly mark: string; readonly news: string }[] = []
  page.on('console', (message) => {
    const [mark, ...news] = message.text().split(' ')
    heard.push({ mark: mark ?? '', news: news.join(' ') })
  })
  await cdp.send('Performance.enable')
  await page.addInitScript(announceCommits, COMMIT_MARK)
  await page.addInitScript(announceAnswers, { mark: ANSWER_MARK, shortest: SHORTEST_ANSWER })

  const listen = async (mark: string, wait: (page: Page) => Promise<void>, action: () => Promise<unknown>): Promise<readonly string[]> => {
    await wait(page)
    heard.length = 0
    await action()
    await wait(page)
    return heard.flatMap((one) => (one.mark === mark ? [one.news] : []))
  }

  return {
    page,
    cdp,
    commits: (action) => listen(COMMIT_MARK, rest, action),
    answer: async (action) => Math.max(0, ...(await listen(ANSWER_MARK, settle, action)).map(Number)),
  }
}

export async function settle(page: Page): Promise<void> {
  await rest(page)
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
}

export async function rest(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const willEnd = ({ effect, playState }: Animation): boolean => {
      const end = effect?.getComputedTiming().endTime
      return playState === 'running' && typeof end === 'number' && Number.isFinite(end)
    }
    await Promise.allSettled(document.getAnimations().flatMap((animation) => (willEnd(animation) ? [animation.finished] : [])))
  })
  await page.waitForTimeout(QUIET)
}

function announceAnswers({ mark, shortest }: { readonly mark: string; readonly shortest: number }): void {
  const wanted: PerformanceObserverInit & { readonly durationThreshold: number } = { type: 'event', durationThreshold: shortest, buffered: true }
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry instanceof PerformanceEventTiming && entry.interactionId > 0) console.debug(mark, entry.duration)
    }
  }).observe(wanted)
}
