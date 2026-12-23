import type { TreeItem } from '@mattymroz/tessera/tree'
import { LIBRARY } from '../library/library'

export function listPages(): readonly TreeItem[] {
  const groups = [...new Set(LIBRARY.elements.map(({ group }) => group))]
  return [
    { id: 'pillars', title: 'Pillars', items: LIBRARY.pillars.map(({ name, title }) => ({ id: `/pillars/${name}`, title })) },
    ...groups.map((group) => ({
      id: group,
      title: group,
      items: LIBRARY.elements.filter((element) => element.group === group).map(({ name, title }) => ({ id: `/elements/${name}`, title })),
    })),
  ]
}
