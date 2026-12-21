const TALL_LINES = 40

export const ADDRESS = 'https://mangashift.com/projects/7f3a9c2e/chapters/0012/pages/0003/bubbles?highlight=translation-review&language=pl-PL'
export const PATH = 'C:\\Users\\Reader\\AppData\\Local\\MangaShift\\workspace\\projects\\7f3a9c2e\\chapters\\0012\\page-0003.webp'
export const HASH = '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'
export const WORD = 'Donaudampfschifffahrtselektrizitätenhauptbetriebswerkbauunterbeamtengesellschaft'
export const NUMBER = '123456789012345678901234567890'
export const TALL = Array.from({ length: TALL_LINES }, (_, index) => `Line ${index + 1} of a description far taller than a small window.`).join(' ')

export const TEXTS = [
  ['url', ADDRESS],
  ['path', PATH],
  ['hash', HASH],
  ['word', WORD],
  ['number', NUMBER],
] as const
