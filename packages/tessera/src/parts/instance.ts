export const INSTANCE_KEYS = {
  '--ts-i-value': '<number>',
  '--ts-i-start': '<number>',
  '--ts-i-x': '<length>',
  '--ts-i-y': '<length>',
  '--ts-i-inline-size': '<length>',
  '--ts-i-block-size': '<length>',
  '--ts-i-spare': '<length>',
  '--ts-i-press-center': '<length>',
  '--ts-i-tip-x': '<length>',
  '--ts-i-tip-y': '<length>',
  '--ts-i-tip-width': '<length>',
  '--ts-i-tip-arrow': '<length>',
  '--ts-i-tip-room': '<length>',
  '--ts-i-tip-squish': '<number>',
  '--ts-i-stretch': '<number>',
  '--ts-i-color': '<color>',
} as const

export type InstanceKey = keyof typeof INSTANCE_KEYS

export type InstanceValues = { readonly [K in InstanceKey]?: string | number }

export function writeInstance(element: ElementCSSInlineStyle, values: InstanceValues): void {
  for (const [key, value] of Object.entries(values)) element.style.setProperty(key, String(value))
}
