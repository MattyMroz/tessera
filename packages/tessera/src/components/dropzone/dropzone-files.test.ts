import { describe, expect, it } from 'vitest'
import { isAccepted, kindNames, mayBeAccepted, shortName, sortFiles, splitName } from './dropzone-files'

const PICTURES = 'image/png, image/jpeg'

function fileOf(name: string, type: string, bytes = 1): File {
  return new File([new Uint8Array(bytes)], name, { type })
}

describe('accepted kinds', () => {
  it('match a type, a family of types and an extension in any case', () => {
    expect(isAccepted(fileOf('a.png', 'image/png'), PICTURES)).toBe(true)
    expect(isAccepted(fileOf('a.gif', 'image/gif'), PICTURES)).toBe(false)
    expect(isAccepted(fileOf('a.gif', 'image/gif'), 'image/*')).toBe(true)
    expect(isAccepted(fileOf('Chapter.CBZ', ''), '.cbz')).toBe(true)
    expect(isAccepted(fileOf('notes', ''), undefined)).toBe(true)
  })

  it('are refused during a drag only when no type in it can match', () => {
    expect(mayBeAccepted(['text/plain'], PICTURES)).toBe(false)
    expect(mayBeAccepted(['text/plain', 'image/png'], PICTURES)).toBe(true)
    expect(mayBeAccepted([''], PICTURES)).toBe(true)
    expect(mayBeAccepted(['text/plain'], '.cbz')).toBe(true)
    expect(mayBeAccepted([], PICTURES)).toBe(true)
  })

  it('have short names for the sheets', () => {
    expect(kindNames('image/png,image/jpeg,.jpg,application/pdf,image/svg+xml,image/*')).toEqual(['PNG', 'JPG', 'PDF'])
    expect(kindNames(undefined)).toEqual([])
  })
})

describe('sorted files', () => {
  it('keep the files that fit and give each other one its first problem', () => {
    const small = fileOf('one.png', 'image/png')
    const large = fileOf('two.png', 'image/png', 20)
    const text = fileOf('three.txt', 'text/plain', 20)
    const extra = fileOf('four.png', 'image/png')
    const folder = fileOf('chapter', '')
    const { accepted, rejected } = sortFiles({ files: [small, large, text, extra], folders: [folder] }, { accept: PICTURES, maxSize: 10, maxFiles: 1 })
    expect(accepted).toEqual([small])
    expect(rejected.map(({ file, problem }) => [file.name, problem])).toEqual([
      ['chapter', 'folder'],
      ['two.png', 'size'],
      ['three.txt', 'type'],
      ['four.png', 'count'],
    ])
  })
})

describe('file names', () => {
  it('are cut before the last letters and the extension', () => {
    expect(splitName('chapter-12-page-007.png')).toEqual({ start: 'chapter-12-page-', end: '007.png', extension: 'png' })
    expect(splitName('a-long-name-without-a-kind')).toEqual({ start: 'a-long-name-without-a-k', end: 'ind', extension: '' })
  })

  it('stay whole when they are short or have only an extension to show', () => {
    expect(splitName('page-01.png')).toEqual({ start: '', end: 'page-01.png', extension: 'png' })
    expect(splitName('.gitattributes')).toEqual({ start: '.gitattribu', end: 'tes', extension: '' })
  })

  it('are never cut inside a letter made of two units', () => {
    expect(splitName('snow-and-more-snow-❄️😀😀😀.png').end).toBe('😀😀😀.png')
  })

  it('have at most 24 letters in a message', () => {
    expect(shortName('notes.txt')).toBe('notes.txt')
    expect(shortName('a-very-long-name-of-the-notes-for-chapter-twelve.txt')).toBe('a-very-long-name…lve.txt')
    expect(Array.from(shortName('a-very-long-name-of-the-notes-for-chapter-twelve.txt'))).toHaveLength(24)
  })
})
