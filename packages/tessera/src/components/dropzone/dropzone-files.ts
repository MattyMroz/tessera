// ── Types ─────────────────────────────────────────────────────────────────────

export type FileProblem = 'folder' | 'type' | 'size' | 'count'

export type FileRejection = { readonly file: File; readonly name: string; readonly problem: FileProblem }

export type FileLimits = {
  readonly accept?: string | undefined
  readonly maxSize?: number | undefined
  readonly maxFiles?: number | undefined
}

export type GivenFiles = { readonly files: readonly File[]; readonly folders?: readonly File[] }

export type SortedFiles = { readonly accepted: readonly File[]; readonly rejected: readonly FileRejection[] }

export type FileName = { readonly start: string; readonly end: string; readonly extension: string }

// ── Kinds ─────────────────────────────────────────────────────────────────────

const ANY_OF = '/*'
const PICTURES = 'image/*'
const LONGEST_EXTENSION = 4

function kindsOf(accept: string | undefined): string[] {
  return (accept ?? '')
    .split(',')
    .map((kind) => kind.trim().toLowerCase())
    .filter(Boolean)
}

function isOfKind(kind: string, type: string, name: string): boolean {
  if (kind.startsWith('.')) return name.toLowerCase().endsWith(kind)
  return kind.endsWith(ANY_OF) ? type.startsWith(kind.slice(0, -1)) : type === kind
}

export function isAccepted({ name, type }: Pick<File, 'name' | 'type'>, accept: string | undefined): boolean {
  const kinds = kindsOf(accept)
  return kinds.length === 0 || kinds.some((kind) => isOfKind(kind, type.toLowerCase(), name))
}

export function mayBeAccepted(types: readonly string[], accept: string | undefined): boolean {
  const kinds = kindsOf(accept)
  if (kinds.length === 0 || types.length === 0 || kinds.some((kind) => kind.startsWith('.'))) return true
  return types.some((type) => type === '' || kinds.some((kind) => isOfKind(kind, type.toLowerCase(), '')))
}

export function kindNames(accept: string | undefined): string[] {
  const names = kindsOf(accept).map((kind) => (kind.split(/[./]/).at(-1) ?? '').replace('jpeg', 'jpg'))
  return [...new Set(names)].filter((name) => /^[a-z0-9]+$/.test(name) && name.length <= LONGEST_EXTENSION).map((name) => name.toUpperCase())
}

export function isPicture(preview: string | File | undefined): boolean {
  return preview instanceof File ? isOfKind(PICTURES, preview.type, '') : preview !== undefined
}

// ── Names ─────────────────────────────────────────────────────────────────────

const KEPT = 3
const SHORT = 12
const LONGEST_NAME = 24
const HUNDRED = 100

export const percent = (share: number): string => `${Math.round(share * HUNDRED)}%`

export function splitName(name: string): FileName {
  const dot = name.lastIndexOf('.')
  const extension = dot > 0 && name.length - dot - 1 <= LONGEST_EXTENSION ? name.slice(dot + 1) : ''
  const letters = Array.from(extension === '' ? name : name.slice(0, dot))
  if (name.length <= SHORT || letters.length <= KEPT) return { start: '', end: name, extension }
  return { start: letters.slice(0, -KEPT).join(''), end: `${letters.slice(-KEPT).join('')}${extension && `.${extension}`}`, extension }
}

export function shortName(name: string): string {
  const { start, end } = splitName(name)
  const letters = Array.from(start)
  const room = LONGEST_NAME - Array.from(end).length
  return letters.length <= room ? name : `${letters.slice(0, room - 1).join('')}…${end}`
}

// ── Files ─────────────────────────────────────────────────────────────────────

const refuse = (file: File, problem: FileProblem): FileRejection => ({ file, name: shortName(file.name), problem })

export function sortFiles({ files, folders = [] }: GivenFiles, { accept, maxSize, maxFiles }: FileLimits): SortedFiles {
  const accepted: File[] = []
  const rejected = folders.map((file) => refuse(file, 'folder'))
  for (const file of files) {
    if (!isAccepted(file, accept)) rejected.push(refuse(file, 'type'))
    else if (maxSize !== undefined && file.size > maxSize) rejected.push(refuse(file, 'size'))
    else if (maxFiles !== undefined && accepted.length >= maxFiles) rejected.push(refuse(file, 'count'))
    else accepted.push(file)
  }
  return { accepted, rejected }
}
