import type { PillarDoc } from '../../doc'

export const doc: PillarDoc = {
  title: 'Shape',
  summary: 'One choice of corners. A corner inside another one shares its center, so the gap between them is even all the way round.',
  right: 'The inner corner is smaller by the gap, and both have one center.',
  wrong: 'Both corners have the same radius, so the gap swells in the corner.',
}
