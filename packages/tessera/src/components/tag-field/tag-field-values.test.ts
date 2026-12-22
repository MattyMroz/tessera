import { describe, expect, it } from 'vitest'
import { fromOptions, newsOf, readPasted, readTyped, splitTags, withTags } from './tag-field-values'

const OPTIONS = [
  { value: 'sf', label: 'Science fiction' },
  { value: 'drama', label: 'Drama' },
]

describe('tags', () => {
  it('split at commas, semicolons, tabs and new lines, without empty ones', () => {
    expect(splitTags(' one, two;three\tfour\r\nfive,, ')).toEqual(['one', 'two', 'three', 'four', 'five'])
    expect(splitTags('two words')).toEqual(['two words'])
  })

  it('join the ones already there and name the last repeated one as it is written there', () => {
    expect(withTags(['Night'], ['rain', 'night', 'RAIN'])).toEqual({ tags: ['Night', 'rain'], repeated: 'rain' })
    expect(withTags(['Night'], ['snow'])).toEqual({ tags: ['Night', 'snow'], repeated: undefined })
  })

  it('are news only when something was added, removed or repeated', () => {
    expect(newsOf(['night'], { tags: ['night', 'rain', 'snow'], repeated: 'night' })).toEqual([
      ['added', ['rain', 'snow']],
      ['repeated', ['night']],
    ])
    expect(newsOf(['night', 'rain'], { tags: ['night'], repeated: undefined })).toEqual([['removed', ['rain']]])
    expect(newsOf(['night'], { tags: ['night'], repeated: undefined })).toEqual([])
  })
})

describe('a draft', () => {
  it('stays a draft until a separator is typed', () => {
    expect(readTyped('two words')).toBeUndefined()
    expect(readTyped('rain,')).toEqual({ added: ['rain'], rest: '' })
    expect(readTyped('rain, sn')).toEqual({ added: ['rain'], rest: 'sn' })
    expect(readTyped(',')).toEqual({ added: [], rest: '' })
  })

  it('becomes tags when a list is pasted, and keeps what was typed before', () => {
    expect(readPasted('one word', 'ra')).toBeUndefined()
    expect(readPasted('one\ntwo', 'ra')).toEqual({ added: ['one', 'two'], rest: 'ra' })
  })

  it('takes only known options and leaves the rest in the field', () => {
    expect(fromOptions({ added: ['SCIENCE FICTION', 'drama', 'horror'], rest: 'co' }, OPTIONS)).toEqual({ added: ['sf', 'drama'], rest: 'horror, co' })
    expect(fromOptions({ added: ['drama'], rest: '' }, OPTIONS)).toEqual({ added: ['drama'], rest: '' })
  })
})
