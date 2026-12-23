export type Node = { readonly type: string }

export function read(node: unknown, ...keys: readonly string[]): unknown {
  return keys.reduce((value, key) => (typeof value === 'object' && value !== null ? Reflect.get(value, key) : undefined), node)
}

export function childOf(node: unknown, ...keys: readonly string[]): Node | undefined {
  const child = read(node, ...keys)
  return isNode(child) ? child : undefined
}

export function childrenOf(node: unknown, ...keys: readonly string[]): readonly Node[] {
  const children = read(node, ...keys)
  return Array.isArray(children) ? children.filter(isNode) : []
}

export function tagOf(opening: unknown): string {
  const name = childOf(opening, 'name')
  if (name?.type !== 'JSXMemberExpression') return String(read(name, 'name'))
  return `${tagOf({ name: childOf(name, 'object') })}.${String(read(name, 'property', 'name'))}`
}

export function isNativeTag(tag: string): boolean {
  return /^[a-z]/.test(tag) && !tag.includes('.')
}

export function valueOf(attribute: unknown): unknown {
  const value = childOf(attribute, 'value')
  const written = value?.type === 'JSXExpressionContainer' ? childOf(value, 'expression') : value
  if (written?.type !== 'TemplateLiteral') return read(written, 'value')
  return childrenOf(written, 'expressions').length === 0 ? read(written, 'quasis', '0', 'value', 'cooked') : undefined
}

export function attributeOf(opening: unknown, wanted: string): unknown {
  return valueOf(childrenOf(opening, 'attributes').find((attribute) => read(attribute, 'name', 'name') === wanted))
}

function isNode(value: unknown): value is Node {
  return typeof read(value, 'type') === 'string'
}
