// ── Constants ─────────────────────────────────────────────────────────────────

const SECURE = 'https://'
const WRAPPED = /^<(.+)>$/
const OTHER_SCHEME = /^(?!https?:)[a-z][a-z\d+.-]*:\/\//i
const PARTS = /^(https?:\/\/)?([^/?#@\s]*@)?([^/?#@\s]+)(\S*)$/i
const HOST = /^(\[[\da-f:.]+\]|[^:[\]]+)(?::\d+)?$/i
const LABEL = /^[\p{L}\p{M}\p{N}](?:[\p{L}\p{M}\p{N}_-]*[\p{L}\p{M}\p{N}])?$/u
const TOP_LABEL = /^(?:[\p{L}\p{M}]{2,}|xn--[a-z\d-]+)$/u
const FOUR_NUMBERS = /^\d{1,3}(?:\.\d{1,3}){3}$/
const THIS_COMPUTER = 'localhost'
const LATIN = /^[\p{Script=Latin}\p{M}\d.:[\]_-]+$/u
const WWW = /^www\.(?=[^.]+\.)/
const HIDDEN_SIGN = /\p{C}/u

// ── Types ─────────────────────────────────────────────────────────────────────

export type Address = { readonly value: string; readonly site: string; readonly rest: string }

// ── Addresses ─────────────────────────────────────────────────────────────────

function leadsSomewhere(host: string): boolean {
  const [, name] = HOST.exec(host) ?? []
  if (name === undefined) return false
  if (name.startsWith('[') || name === THIS_COMPUTER || FOUR_NUMBERS.test(name)) return true
  const labels = name.split('.')
  return labels.length > 1 && labels.every((label) => LABEL.test(label)) && TOP_LABEL.test(labels.at(-1) ?? '')
}

function readable(rest: string): string {
  if (rest === '/') return ''
  try {
    const plain = decodeURI(rest)
    return HIDDEN_SIGN.test(plain) ? rest : plain
  } catch {
    return rest
  }
}

export function readAddress(text: string): Address | null {
  const typed = text.trim().replace(WRAPPED, '$1')
  const [, scheme, person, name, rest] = PARTS.exec(typed) ?? []
  if (name === undefined || rest === undefined || OTHER_SCHEME.test(typed)) return null
  if (person !== undefined && scheme === undefined) return null
  const host = name.toLowerCase()
  const value = `${scheme?.toLowerCase() ?? SECURE}${person ?? ''}${host}${rest}`
  if (!leadsSomewhere(host) || !URL.canParse(value)) return null
  const site = LATIN.test(host) ? host : new URL(value).host
  return { value, site: site.replace(WWW, ''), rest: readable(rest) }
}

export function firstAddress(list: string): string {
  return list.split(/[\r\n]+/).find((line) => line !== '' && !line.startsWith('#')) ?? ''
}
