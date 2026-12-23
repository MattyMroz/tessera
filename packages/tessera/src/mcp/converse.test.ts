import { describe, expect, test } from 'vitest'
import { startConversation } from './converse'
import { createTools } from './tools'

const ELEMENTS = [
  { name: 'button', title: 'Button', group: 'Buttons', summary: 'Starts an action.' },
  { name: 'date-field', title: 'Date field', group: 'Fields', summary: 'A date or a range of dates.' },
  { name: 'slider', title: 'Slider', group: 'Choices', summary: 'One number out of a range.' },
]
const DOCUMENTS: Readonly<Record<string, string>> = { button: '# Button\n- `busy`', 'date-field': '# Date field', slider: '# Slider\n- `onValueCommit`' }
const META = { 'io.modelcontextprotocol/protocolVersion': '2026-07-28', 'io.modelcontextprotocol/clientCapabilities': {} }

function start() {
  const tools = createTools({ elements: ELEMENTS, readDocument: (name) => DOCUMENTS[name] ?? '' })
  const reply = startConversation({ version: '1.2.3', tools })
  return (message: object | string): unknown => {
    const line = reply(typeof message === 'string' ? message : JSON.stringify({ jsonrpc: '2.0', ...message }))
    const answer: unknown = line === undefined ? undefined : JSON.parse(line)
    return answer
  }
}

function call(name: string, input: object) {
  return start()({ id: 1, method: 'tools/call', params: { _meta: META, name, arguments: input } })
}

function said(text: string, isError = false) {
  return { result: { content: [{ type: 'text', text }], isError } }
}

describe('a client that sends the version with every request', () => {
  test('learns the versions, the identity and how to use the library', () => {
    expect(start()({ id: 'a', method: 'server/discover', params: { _meta: META } })).toMatchObject({
      jsonrpc: '2.0',
      id: 'a',
      result: {
        resultType: 'complete',
        supportedVersions: ['2026-07-28', '2025-11-25', '2025-06-18'],
        capabilities: { tools: {} },

        ttlMs: 3_600_000,
        cacheScope: 'public',
        _meta: { 'io.modelcontextprotocol/serverInfo': { name: 'tessera', version: '1.2.3' } },
      },
    })
  })

  test('is told which versions there are when it asks for another', () => {
    const answer = start()({ id: 2, method: 'tools/list', params: { _meta: { ...META, 'io.modelcontextprotocol/protocolVersion': '1900-01-01' } } })
    expect(answer).toMatchObject({ id: 2, error: { code: -32022, data: { supported: ['2026-07-28', '2025-11-25', '2025-06-18'], requested: '1900-01-01' } } })
  })

  test('is refused without a version and without its capabilities', () => {
    const say = start()
    expect(say({ id: 3, method: 'tools/list' })).toMatchObject({ error: { code: -32602 } })
    expect(say({ id: 4, method: 'tools/list', params: { _meta: { 'io.modelcontextprotocol/protocolVersion': '2026-07-28' } } })).toMatchObject({ error: { code: -32602 } })
  })
})

describe('a client that starts with a greeting', () => {
  test.each([
    ['2025-06-18', '2025-06-18'],
    ['2024-11-05', '2025-11-25'],
  ])('asks for %s, gets %s and then needs no version', (requested, given) => {
    const say = start()
    const greeting = say({ id: 1, method: 'initialize', params: { protocolVersion: requested, capabilities: {}, clientInfo: { name: 'old', version: '1' } } })
    expect(greeting).toMatchObject({ result: { protocolVersion: given, capabilities: { tools: {} }, serverInfo: { name: 'tessera', version: '1.2.3' } } })
    expect(say({ method: 'notifications/initialized' })).toBeUndefined()
    expect(say({ id: 2, method: 'ping' })).toMatchObject({ id: 2, result: {} })
    expect(say({ id: 3, method: 'tools/list' })).toMatchObject({ result: { tools: [{ name: 'list_elements' }, { name: 'read_element' }, { name: 'search_elements' }] } })
  })
})

describe('the tools', () => {
  test('list the elements by group', () => {
    const text = '## Buttons\n- button: Starts an action.\n\n## Fields\n- date-field: A date or a range of dates.\n\n## Choices\n- slider: One number out of a range.'
    expect(call('list_elements', {})).toMatchObject(said(text))
  })

  test('read an element by its name and by its title', () => {
    expect(call('read_element', { name: 'button' })).toMatchObject(said('# Button\n- `busy`'))
    expect(call('read_element', { name: 'Date Field' })).toMatchObject(said('# Date field'))
  })

  test('answer a wrong name with the nearest ones and never leave the folder', () => {
    expect(call('read_element', { name: 'range-slider' })).toMatchObject(said('There is no element "range-slider". Did you mean slider, date-field?', true))
    expect(call('read_element', { name: '../../package' })).toMatchObject(said('There is no element "../../package". list_elements shows everything there is.', true))
  })

  test('find an element by a sentence and by a prop', () => {
    expect(call('search_elements', { query: 'a date range' })).toMatchObject(said('- date-field: A date or a range of dates.\n- slider: One number out of a range.'))
    expect(call('search_elements', { query: 'onValueCommit' })).toMatchObject(said('- slider: One number out of a range.'))
    expect(call('search_elements', { query: 'zebra' })).toMatchObject(said('Nothing matches "zebra". list_elements shows everything there is.'))
  })

  test('say what is missing', () => {
    expect(call('read_element', {})).toMatchObject(said('Give name as a string.', true))
    expect(call('draw_element', {})).toMatchObject({ error: { code: -32602 } })
  })
})

test('a line that is no request gets an error and a notification gets silence', () => {
  const say = start()
  expect(say('{')).toMatchObject({ id: null, error: { code: -32700 } })
  expect(say('[]')).toMatchObject({ id: null, error: { code: -32600 } })
  expect(say({ id: 1, method: 'resources/list', params: { _meta: META } })).toMatchObject({ error: { code: -32601 } })
  expect(say({ method: 'notifications/cancelled', params: { requestId: 1 } })).toBeUndefined()
})
