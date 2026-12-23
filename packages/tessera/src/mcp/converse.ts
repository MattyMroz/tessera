import type { Tool } from './tools'

export type Server = {
  readonly version: string
  readonly tools: readonly Tool[]
}

type Fields = Readonly<Record<string, unknown>>
type Request = { readonly id: string | number; readonly method: string; readonly params: Fields }
type Problem = { readonly code: number; readonly message: string; readonly data?: Fields }
type Reply = { readonly result: Fields } | { readonly error: Problem }

const NAME = 'tessera'
const STATELESS = '2026-07-28'
const WITH_GREETING: readonly string[] = ['2025-11-25', '2025-06-18']
const VERSIONS: readonly string[] = [STATELESS, ...WITH_GREETING]
const META = 'io.modelcontextprotocol'
const CODES = { notJson: -32700, notRequest: -32600, noMethod: -32601, badParams: -32602, otherVersion: -32022 } as const
const CAPABILITIES = { tools: {} } as const
const CACHE = { ttlMs: 3_600_000, cacheScope: 'public' } as const
const INSTRUCTIONS =
  'Tessera is a React library of finished elements. Before you write an interface, call list_elements, then read_element for each element you use. Compose elements and lay them out with Group, Card and Frame. Do not write className, style, CSS, colors or pixels: an element takes its size, corners and colors from the place it stands in.'

export function startConversation(server: Server): (line: string) => string | undefined {
  let isGreeted = false
  return (line) => {
    const message = readJson(line)
    if (message === undefined) return write(null, fail(CODES.notJson, 'This line is not JSON.'))
    if (isFields(message) && !('id' in message)) return undefined
    if (!isRequest(message)) return write(null, fail(CODES.notRequest, 'A request has an id and a method.'))
    if (message.method === 'initialize') isGreeted = true
    const params = isFields(message.params) ? message.params : {}
    return write(message.id, findObjection(message.method, params, isGreeted) ?? answer(server, message.method, params))
  }
}

function findObjection(method: string, params: Fields, isGreeted: boolean): Reply | undefined {
  const meta = isFields(params._meta) ? params._meta : {}
  const requested = meta[`${META}/protocolVersion`]
  if (requested === undefined) {
    const isAllowed = isGreeted || method === 'ping'
    return isAllowed ? undefined : fail(CODES.badParams, `Put ${META}/protocolVersion in _meta, or start with initialize. Versions: ${VERSIONS.join(', ')}.`)
  }
  if (typeof requested !== 'string' || !VERSIONS.includes(requested)) {
    return fail(CODES.otherVersion, 'Unsupported protocol version', { supported: VERSIONS, requested })
  }
  return isFields(meta[`${META}/clientCapabilities`]) ? undefined : fail(CODES.badParams, `Put ${META}/clientCapabilities in _meta.`)
}

function answer(server: Server, method: string, params: Fields): Reply {
  const identity = { name: NAME, version: server.version }
  const done = (fields: Fields): Reply => ({ result: { resultType: 'complete', ...fields, _meta: { [`${META}/serverInfo`]: identity } } })
  switch (method) {
    case 'initialize':
      return done({ protocolVersion: chooseVersion(params.protocolVersion), capabilities: CAPABILITIES, serverInfo: identity, instructions: INSTRUCTIONS })
    case 'server/discover':
      return done({ supportedVersions: VERSIONS, capabilities: CAPABILITIES, instructions: INSTRUCTIONS, ...CACHE })
    case 'ping':
      return done({})
    case 'tools/list':
      return done({ tools: server.tools.map(describeTool), ...CACHE })
    case 'tools/call':
      return callTool(server.tools, params, done)
    default:
      return fail(CODES.noMethod, `There is no method ${method}.`)
  }
}

function chooseVersion(requested: unknown): string | undefined {
  return WITH_GREETING.find((version) => version === requested) ?? WITH_GREETING[0]
}

function describeTool({ name, title, description, needs }: Tool): Fields {
  const input = needs
    ? { type: 'object', properties: { [needs.name]: { type: 'string', description: needs.description } }, required: [needs.name], additionalProperties: false }
    : { type: 'object', additionalProperties: false }
  return { name, title, description, inputSchema: input, annotations: { readOnlyHint: true, openWorldHint: false } }
}

function callTool(tools: readonly Tool[], params: Fields, done: (fields: Fields) => Reply): Reply {
  const tool = tools.find(({ name }) => name === params.name)
  if (!tool) return fail(CODES.badParams, `There is no tool ${JSON.stringify(params.name)}.`)
  const word = tool.needs ? (isFields(params.arguments) ? params.arguments[tool.needs.name] : undefined) : ''
  const { text, isError } = typeof word === 'string' ? tool.run(word) : { text: `Give ${tool.needs?.name} as a string.`, isError: true }
  return done({ content: [{ type: 'text', text }], isError })
}

function fail(code: number, message: string, data?: Fields): Reply {
  return { error: data ? { code, message, data } : { code, message } }
}

function write(id: string | number | null, reply: Reply): string {
  return JSON.stringify({ jsonrpc: '2.0', id, ...reply })
}

function readJson(line: string): unknown {
  try {
    return JSON.parse(line)
  } catch {
    return undefined
  }
}

function isFields(value: unknown): value is Fields {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isRequest(message: unknown): message is Request {
  return isFields(message) && typeof message.method === 'string' && (typeof message.id === 'string' || typeof message.id === 'number')
}
