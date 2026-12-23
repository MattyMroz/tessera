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

function isNode(value: unknown): value is Node {
  return typeof read(value, 'type') === 'string'
}
