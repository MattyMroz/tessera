import type { ElementApi, NamedType, Need, PartApi, PropApi } from './api.ts'

const NEEDS: Readonly<Record<Need, string>> = { always: ', required', sometimes: ', required in some cases', never: '' }

export function writeElement({ title, summary, preview, parts, types, keyboard }: ElementApi): string {
  const sections = [
    `# ${title}`,
    summary,
    writeCode('tsx', preview),
    ...parts.flatMap(writePart),
    ...writeTypes(types),
    ...writeList('Keyboard', keyboard.map(({ keys, does }) => `- ${keys}: ${does}`)),
  ]
  return `${sections.join('\n\n')}\n`
}

function writeCode(language: string, code: string): string {
  return `\`\`\`${language}\n${code}\n\`\`\``
}

function writeInline(code: string): string {
  return code.includes('`') ? `\`\` ${code} \`\`` : `\`${code}\``
}

function writePart({ name, generics, props, takesNative }: PartApi): readonly string[] {
  const native = takesNative ? ['- Also takes `ref` and the native attributes of its root, but no `className` and no `style`.'] : []
  const lines = [...props.map(writeProp), ...native]
  return [generics ? `## \`${name}<${generics}>\`` : `## ${name}`, lines.length > 0 ? lines.join('\n') : 'No props.']
}

function writeProp({ name, type, required, default: value, text }: PropApi): string {
  return `- ${writeInline(name)}: ${writeInline(type)}${NEEDS[required]}${value === undefined ? '' : `, default ${writeInline(value)}`}. ${text}`
}

function writeTypes(types: readonly NamedType[]): readonly string[] {
  return types.length > 0 ? ['## Types', writeCode('ts', types.map(({ code }) => code).join('\n\n'))] : []
}

function writeList(title: string, lines: readonly string[]): readonly string[] {
  return lines.length > 0 ? [`## ${title}`, lines.join('\n')] : []
}
