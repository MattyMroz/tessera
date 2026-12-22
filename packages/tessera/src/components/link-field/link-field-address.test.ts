import { describe, expect, it } from 'vitest'
import { firstAddress, readAddress } from './link-field-address'

describe('reading an address', () => {
  it.each([
    ['a full address', 'https://northfold.studio/journal', 'https://northfold.studio/journal', 'northfold.studio', '/journal'],
    ['an address without a protocol', 'northfold.studio/journal', 'https://northfold.studio/journal', 'northfold.studio', '/journal'],
    ['an address that is not secure', 'http://northfold.studio', 'http://northfold.studio', 'northfold.studio', ''],
    ['spaces and angle brackets around it', ' <https://northfold.studio/>\n', 'https://northfold.studio/', 'northfold.studio', ''],
    ['capitals in the name only', 'HTTPS://Northfold.Studio/About', 'https://northfold.studio/About', 'northfold.studio', '/About'],
    ['www, which is kept but not shown', 'www.northfold.studio?tab=1#top', 'https://www.northfold.studio?tab=1#top', 'northfold.studio', '?tab=1#top'],
    ['www as the name itself', 'www.studio', 'https://www.studio', 'www.studio', ''],
    ['a port', 'localhost:4450/lab', 'https://localhost:4450/lab', 'localhost:4450', '/lab'],
    ['four numbers', 'http://192.168.0.12/admin', 'http://192.168.0.12/admin', '192.168.0.12', '/admin'],
    ['an address of the sixth version', 'http://[::1]:8080/', 'http://[::1]:8080/', '[::1]:8080', ''],
    ['Polish letters', 'żółw.pl/mapa', 'https://żółw.pl/mapa', 'żółw.pl', '/mapa'],
    ['an encoded path, shown in plain letters', 'https://example.com/%C5%81%C3%B3d%C5%BA', 'https://example.com/%C5%81%C3%B3d%C5%BA', 'example.com', '/Łódź'],
    ['a broken code in the path', 'https://example.com/100%', 'https://example.com/100%', 'example.com', '/100%'],
  ])('takes %s', (_, text, value, site, rest) => {
    expect(readAddress(text)).toEqual({ value, site, rest })
  })

  it.each([
    ['nothing', ''],
    ['a word', 'northfold'],
    ['a sentence', 'see northfold.studio today'],
    ['an unfinished name', 'northfold.'],
    ['a name with a hole', 'north..fold.studio'],
    ['a number', '3.14'],
    ['a protocol alone', 'https://'],
    ['an e-mail', 'anna@example.com'],
    ['another protocol', 'ftp://example.com/file'],
    ['a script', 'javascript:alert(1)'],
    ['a script that pretends to be an address', 'javascript://example.com/%0Aalert(1)'],
    ['a file', 'C:\\Users\\Reader\\notes'],
  ])('refuses %s', (_, text) => {
    expect(readAddress(text)).toBeNull()
  })

  it('shows where an address really leads', () => {
    expect(readAddress('https://bank.example@evil.example/login')?.site).toBe('evil.example')
    expect(readAddress('https://аpple.com')?.site).toBe('xn--pple-43d.com')
  })

  it('keeps signs that could turn the text around in their code', () => {
    expect(readAddress('https://example.com/%E2%80%AEgnp.exe')?.rest).toBe('/%E2%80%AEgnp.exe')
  })

  it('reads its own result without a change', () => {
    const { value } = readAddress('www.Example.com/a b'.replace(' ', '%20')) ?? { value: '' }
    expect(readAddress(value)?.value).toBe(value)
  })
})

describe('a dropped list of addresses', () => {
  it('gives the first address and skips the notes', () => {
    expect(firstAddress('# from the bookmarks\r\nhttps://a.example\r\nhttps://b.example')).toBe('https://a.example')
    expect(firstAddress('')).toBe('')
  })
})
