import { PAGES } from '../../content'

export const dynamic = 'force-static'

export function GET(): Response {
  const elements = PAGES.map(({ doc }) => {
    const parts = doc.parts.map(({ name, props }) => `  - ${name}: ${props.map((prop) => `${prop.name}${prop.required ? ' (required)' : ''}: ${prop.type}`).join('; ')}`)
    return [`- ${doc.title}: import from '@mattymroz/tessera/${doc.name}'. ${doc.summary}`, ...parts].join('\n')
  })
  return new Response(`# Tessera\n\nReact elements that already fit together.\n\n${elements.join('\n')}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
