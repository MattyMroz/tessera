'use client'

import { Box } from '@mattymroz/tessera/blocks/box'
import { Group } from '@mattymroz/tessera/blocks/group'
import { Mark } from '@mattymroz/tessera/blocks/mark'
import { Message, MESSAGE_ALIGNS, MESSAGE_FLOWS } from '@mattymroz/tessera/blocks/message'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Text } from '@mattymroz/tessera/blocks/text'
import Info from 'lucide-react/icons/info'
import X from 'lucide-react/icons/x'

export function Preview() {
  return (
    <Group columns="fit">
      {MESSAGE_FLOWS.flatMap((flow) =>
        MESSAGE_ALIGNS.map((align) => (
          <Surface key={`${flow} ${align}`} level="card">
            <Message
              flow={flow}
              align={align}
              icon={
                <Mark look="icon">
                  <Info />
                </Mark>
              }
              title={<Text kind="label">{flow}</Text>}
              description={<Text quiet>{align}</Text>}
              actions={<Box look="soft">Action</Box>}
              close={<Box look="ghost" icon={<X />} />}
            />
          </Surface>
        )),
      )}
    </Group>
  )
}
