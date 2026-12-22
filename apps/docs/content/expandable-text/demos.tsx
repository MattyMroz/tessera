'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { ExpandableText } from '@mattymroz/tessera/expandable-text'

const STORY =
  'At four in the morning the street belongs to Marta and to two pigeons that know her by name. She opens the shutters by hand, because the motor broke in October and the sound of the chain wakes nobody any more. The first tray is always rye. It needs the hottest oven, and the oven is hottest when the room is still cold. By five there is a queue of three: a nurse, a driver of the first tram, and a man who has never told her what he does. She does not ask. She knows how he likes his bread, which is more than most people know about him.'

export function Preview() {
  return (
    <div className="w-96 max-w-full">
      <Card>
        <CardHeader level={3} title="The night baker" />
        <ExpandableText lines={3} moreLabel="Read on" lessLabel="Show less">
          {STORY}
        </ExpandableText>
      </Card>
    </div>
  )
}

export function Folded() {
  return (
    <ExpandableText lines={3} moreLabel="Show more" lessLabel="Show less">
      {STORY}
    </ExpandableText>
  )
}

export function Open() {
  return (
    <ExpandableText lines={3} moreLabel="Show more" lessLabel="Show less" defaultOpen>
      {STORY}
    </ExpandableText>
  )
}
