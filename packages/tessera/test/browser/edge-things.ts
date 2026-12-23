import type { Page } from '@playwright/test'

export async function findThingsOutside(page: Page): Promise<string[]> {
  return page.evaluate(listThingsOutside)
}

export async function findCutWords(page: Page): Promise<string[]> {
  return page.evaluate(listCutWords)
}

export async function findShortenedLabels(page: Page): Promise<string[]> {
  return page.locator("[data-block='cell'] > [data-slot='label']").evaluateAll((labels) => {
    const shortened = labels.filter((label) => label.checkVisibility() && label.scrollWidth > label.clientWidth + 1)
    return shortened.map((label) => `the words "${label.textContent?.trim().slice(0, 30)}" are cut in a wide window, ${label.clientWidth}px of ${label.scrollWidth}px are left`)
  })
}

function listThingsOutside(): string[] {
  const CLOSE = 0.5
  const KEEPERS = "main, [data-block='surface']"
  const isLeaving = (thing: Element): boolean => {
    const keeper = thing.parentElement?.closest(KEEPERS)
    if (!keeper || thing.closest('[data-spoken]') || !thing.checkVisibility() || getComputedStyle(thing).position === 'fixed') return false
    let { left, right, top, bottom } = thing.getBoundingClientRect()
    if (right - left < 1 || bottom - top < 1) return false
    for (let around = thing.parentElement; around && around !== keeper; around = around.parentElement) {
      const { overflowX, overflowY } = getComputedStyle(around)
      const box = around.getBoundingClientRect()
      if (overflowX !== 'visible') [left, right] = [Math.max(left, box.left), Math.min(right, box.right)]
      if (overflowY !== 'visible') [top, bottom] = [Math.max(top, box.top), Math.min(bottom, box.bottom)]
    }
    const box = keeper.getBoundingClientRect()
    return left < box.left - CLOSE || right > box.right + CLOSE || top < box.top - CLOSE || bottom > box.bottom + CLOSE
  }
  const leaving = [...document.querySelectorAll("main *, [data-block='surface'] *")].filter(isLeaving)
  const outermost = leaving.filter((thing) => !thing.parentElement || !leaving.includes(thing.parentElement))
  const page = document.documentElement
  const scrolls = page.scrollWidth > page.clientWidth + CLOSE ? [`the page scrolls sideways, ${page.scrollWidth}px in a window of ${page.clientWidth}px`] : []
  return [...scrolls, ...outermost.map((thing) => `${thing.getAttribute('data-block') ?? thing.localName} "${thing.textContent?.trim().slice(0, 30)}" leaves its place in ${thing.closest('[data-demo]')?.getAttribute('data-demo')}`)]
}

function listCutWords(): string[] {
  const SCROLLS = /auto|scroll/
  const nameOf = (thing: Element): string => `"${thing.textContent?.trim().slice(0, 30)}" in ${(thing.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')}`
  const things = [...document.querySelectorAll('body *')].filter((thing) => thing.checkVisibility() && !thing.closest('[data-spoken]') && thing.textContent?.trim())
  const cut = things.flatMap((thing) => {
    const { overflowX, overflowY, textOverflow, webkitLineClamp } = getComputedStyle(thing)
    const isWide = thing.scrollWidth > thing.clientWidth + 1 && !['visible', 'auto', 'scroll'].includes(overflowX)
    const isHigh = thing.scrollHeight > thing.clientHeight + 1 && !['visible', 'auto', 'scroll'].includes(overflowY) && webkitLineClamp === 'none'
    const isFading = getComputedStyle(thing).maskImage !== 'none' || SCROLLS.test(overflowX)
    return [...(isWide && textOverflow !== 'ellipsis' && !isFading ? [`the words ${nameOf(thing)} are cut without three dots`] : []), ...(isHigh ? [`the words ${nameOf(thing)} are cut at the bottom`] : [])]
  })
  const empty = [...document.querySelectorAll("[data-block='cell'] > [data-slot='label']")].flatMap((label) => {
    if (label.closest("[data-columns][style*='repeat(']:not([style*='auto-fit'])")) return []
    const letter = Number.parseFloat(getComputedStyle(label).fontSize)
    return label.checkVisibility() && label.scrollWidth > label.clientWidth + 1 && label.clientWidth < letter ? [`the words ${nameOf(label)} have no room for one letter`] : []
  })
  const crowded = [...document.querySelectorAll("[data-block='group'][data-axis='row']:not([data-columns]) > [data-block='box']")].flatMap((box) => {
    const label = box.querySelector("[data-slot='label']")
    if (!label || label.scrollWidth <= label.clientWidth + 1) return []
    const { top, bottom } = box.getBoundingClientRect()
    const isBeside = [...(box.parentElement?.children ?? [])].some((other) => other !== box && other.getBoundingClientRect().top < bottom && other.getBoundingClientRect().bottom > top)
    return isBeside ? [`the words ${nameOf(box)} are cut although another thing stands in the same row`] : []
  })
  return [...cut, ...empty, ...crowded]
}
